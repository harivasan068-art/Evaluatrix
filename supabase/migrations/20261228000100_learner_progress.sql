create table if not exists public.learner_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);

alter table public.learner_progress enable row level security;

revoke all on table public.learner_progress from anon, authenticated;
grant select, insert, update on table public.learner_progress to authenticated;

create policy "Learners read their own progress"
  on public.learner_progress for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Learners create their own progress"
  on public.learner_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Learners update their own progress"
  on public.learner_progress for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
