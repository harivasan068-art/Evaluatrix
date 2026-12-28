begin;
select plan(6);

select ok(
  (select relrowsecurity from pg_class where oid = 'public.learner_progress'::regclass),
  'learner progress has row-level security enabled'
);

insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at)
values
  ('11111111-1111-4111-8111-111111111111', 'authenticated', 'authenticated', 'learner-a@example.test', '', now()),
  ('22222222-2222-4222-8222-222222222222', 'authenticated', 'authenticated', 'learner-b@example.test', '', now());

insert into public.learner_progress (user_id, payload, revision)
values
  ('11111111-1111-4111-8111-111111111111', '{"answers":{"a":1}}', 1),
  ('22222222-2222-4222-8222-222222222222', '{"answers":{"b":1}}', 1);

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
select is((select count(*)::integer from public.learner_progress), 1, 'a learner reads only their own row');
select is((with changed as (
  update public.learner_progress set payload = '{"answers":{"x":1}}'
  where user_id = '22222222-2222-4222-8222-222222222222' returning 1
) select count(*)::integer from changed), 0, 'a learner cannot update another learner row');

select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
select is((select count(*)::integer from public.learner_progress), 1, 'a second learner reads only their own row');

set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select throws_ok(
  $$select count(*) from public.learner_progress$$,
  '42501', null, 'anonymous visitors cannot read learner progress'
);
select throws_ok(
  $$insert into public.learner_progress (user_id, payload) values ('11111111-1111-4111-8111-111111111111', '{}'::jsonb)$$,
  '42501', null, 'anonymous visitors cannot create learner progress'
);

select * from finish();
rollback;
