window.__startupTimer=setTimeout(()=>{
  const screen=document.getElementById("startup-screen");
  const message=document.getElementById("startup-message");
  const reload=screen?.querySelector(".startup-reload");
  if(!screen||screen.dataset.ready==="true")return;
  message.textContent="Evaluatrix is taking longer than expected to start.";
  reload.hidden=false;
},8000);
