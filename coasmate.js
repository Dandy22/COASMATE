(function () {
  "use strict";

  const C = window.COAS_CONTENT;
  const STORE = "coasmate.v2";
  const root = document.getElementById("root");
  const ICONS = {
    dashboard:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 9.75 19.875V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>',
    rotation:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>',
    stase:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>',
    skills:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" /></svg>',
    drug: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>',
    bookmark:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" /></svg>',
    settings:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>',
    panelLeft:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>',
    panelRight:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>',
    xMark:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m6 18 12-12M6 6l12 12" /></svg>',
    arrowRight:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>',
    chevronRight:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>',
    arrowLeft:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>',
    arrowUpRight:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5 19.5 4.5m0 0H8.25m11.25 0v11.25" /></svg>',
    search:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" /></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5" /></svg>',
    sun: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>',
    moon: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2a8 8 0 1 0 12 12 9 9 0 1 1-12-12Z" /></svg>',
    userCircle:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.964 0a9 9 0 1 0-11.964 0m11.964 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>',
    logout:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9.75" /></svg>',
    star: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m11.48 3.499 2.013 4.078 4.502.655a1.125 1.125 0 0 1 .623 1.918l-3.257 3.175.769 4.485a1.125 1.125 0 0 1-1.632 1.186L12 16.75l-4.498 2.246a1.125 1.125 0 0 1-1.632-1.186l.769-4.485-3.257-3.175a1.125 1.125 0 0 1 .623-1.918l4.502-.655 2.013-4.078a1.125 1.125 0 0 1 2.019 0Z" /></svg>',
    starOutline:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m11.48 3.499 2.013 4.078 4.502.655a1.125 1.125 0 0 1 .623 1.918l-3.257 3.175.769 4.485a1.125 1.125 0 0 1-1.632 1.186L12 16.75l-4.498 2.246a1.125 1.125 0 0 1-1.632-1.186l.769-4.485-3.257-3.175a1.125 1.125 0 0 1 .623-1.918l4.502-.655 2.013-4.078a1.125 1.125 0 0 1 2.019 0Z" /></svg>',
    clipboard:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" /></svg>',
    bookOpen:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>',
    sparkles:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>',
  };

  const ICONS_FILL = {
    dashboard:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z"/></svg>',
    rotation:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z" clip-rule="evenodd"/></svg>',
    stase:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z"/></svg>',
    skills:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z" clip-rule="evenodd"/><path fill-rule="evenodd" d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375ZM6 12a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V12Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 15a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V15Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 18a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V18Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Z" clip-rule="evenodd"/></svg>',
    drug: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M10.5 3.798v5.02a3 3 0 0 1-.879 2.121l-2.377 2.377a9.845 9.845 0 0 1 5.091 1.013 8.315 8.315 0 0 0 5.713.636l.285-.071-3.954-3.955a3 3 0 0 1-.879-2.121v-5.02a23.614 23.614 0 0 0-3 0Zm4.5.138a.75.75 0 0 0 .093-1.495A24.837 24.837 0 0 0 12 2.25a25.048 25.048 0 0 0-3.093.191A.75.75 0 0 0 9 3.936v4.882a1.5 1.5 0 0 1-.44 1.06l-6.293 6.294c-1.62 1.621-.903 4.475 1.471 4.88 2.686.46 5.447.698 8.262.698 2.816 0 5.576-.239 8.262-.697 2.373-.406 3.092-3.26 1.47-4.881L15.44 9.879A1.5 1.5 0 0 1 15 8.818V3.936Z" clip-rule="evenodd"/></svg>',
    bookmark:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>',
    settings:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282-.083-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" clip-rule="evenodd"/></svg>',
  };

  const navGroups = [
    {
      caption: "Utama",
      items: [
        ["", "Dashboard", "dashboard"],
        ["rotation", "My Rotation", "rotation"],
      ],
    },
    {
      caption: "Learning Space",
      items: [
        ["stase", "Stase", "stase"],
        ["skills", "Clinical Skill", "skills"],
        ["drugs", "Drug Reference", "drug"],
      ],
    },
    {
      caption: "Lainnya",
      items: [
        ["bookmarks", "Bookmarks", "bookmark"],
        ["settings", "Settings", "settings"],
      ],
    },
  ];
  const emptyState = () => ({
    profile: {
      name: "",
      email: "",
      rotation: "ipd",
      theme: "light",
      collapsed: false,
    },
    read: {},
    mastered: {},
    bookmarks: [],
    notes: {},
    skillProgress: {},
    answers: {},
    exams: [],
    caseRuns: {},
    cards: {},
    customDiseases: [],
  });
  let state = emptyState();
  let route = { parts: [], query: new URLSearchParams() };
  let searchResults = [];
  let searchOpen = false;
  let timerHandle = null;
  let quiz = null;
  let notice = "";

  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null");
    if (saved && typeof saved === "object") {
      state = Object.assign(emptyState(), saved);
      state.profile = Object.assign(emptyState().profile, saved.profile || {});
    }
  } catch (error) {
    console.warn(
      "CoasMate: data tersimpan tidak dapat dibaca; memakai data baru.",
      error,
    );
    notice =
      "Data lokal sebelumnya tidak dapat dibaca. Aplikasi dimulai dengan data baru.";
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
      return true;
    } catch (error) {
      notice =
        "Penyimpanan browser penuh atau diblokir. Perubahan ini mungkin tidak tersimpan.";
      console.error("CoasMate: gagal menyimpan data.", error);
      return false;
    }
  }

  function showActionModal(title, message, okText, onConfirm) {
    if (!window.antd?.Modal?.confirm || !window.React?.createElement) {
      notice =
        "Modal Ant Design tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman.";
      console.error("CoasMate: Ant Design Modal tidak tersedia.");
      render();
      return;
    }

    const icon = window.React.createElement(
      "span",
      { className: "coasmate-confirm-icon", "aria-hidden": "true" },
      window.React.createElement(
        "span",
        { className: "coasmate-confirm-icon-center" },
        window.React.createElement(
          "svg",
          { viewBox: "0 0 24 24", fill: "none", focusable: "false" },
          window.React.createElement("path", {
            d: "m5 12.5 4.5 4.5L19 7",
            stroke: "currentColor",
            strokeWidth: 3,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        ),
      ),
    );
    window.antd.Modal.confirm({
      title,
      content: message,
      icon,
      okText,
      cancelText: "Batal",
      centered: true,
      className: "coasmate-action-modal",
      width: 600,
      closable: false,
      maskClosable: false,
      onOk: onConfirm,
    });
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  }
  function today() {
    return new Date().toISOString().slice(0, 10);
  }
  function percent(a, b) {
    return b ? Math.round((a / b) * 100) : 0;
  }
  function stase(id) {
    return C.stases.find((item) => item.id === id);
  }
  function disease(id) {
    return allDiseases().find((item) => item.id === id);
  }
  function allDiseases() {
    return C.diseases.concat(state.customDiseases || []);
  }
  function link(path, label, cls) {
    return (
      '<a class="' + (cls || "") + '" href="#/' + path + '">' + label + "</a>"
    );
  }
  function pill(text, cls) {
    return '<span class="pill ' + (cls || "") + '">' + esc(text) + "</span>";
  }
  function button(action, label, cls, attrs) {
    return (
      '<button type="button" class="' +
      (cls || "btn") +
      '" data-action="' +
      action +
      '" ' +
      (attrs || "") +
      ">" +
      label +
      "</button>"
    );
  }
  function rowArrow() {
    return (
      '<span class="row-arrow" aria-hidden="true">' +
      ICONS.chevronRight +
      "</span>"
    );
  }
  function progressBar(value, label) {
    return (
      '<div class="progress-label"><span>' +
      esc(label || "Progress") +
      "</span><b>" +
      value +
      '%</b></div><div class="progress"><i style="width:' +
      Math.max(0, Math.min(100, value)) +
      '%"></i></div>'
    );
  }
  function sections(items) {
    return (
      '<div class="article-sections">' +
      items
        .map(
          ([title, text]) =>
            '<section class="card article-section"><h3>' +
            esc(title) +
            "</h3><p>" +
            esc(text || "Belum ada informasi untuk bagian ini.") +
            "</p></section>",
        )
        .join("") +
      "</div>"
    );
  }
  function pageHeader(eyebrow, title, description, actions) {
    return (
      '<header class="page-heading"><div>' +
      (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
      "<h1>" +
      esc(title) +
      "</h1>" +
      (description ? '<p class="muted">' + esc(description) + "</p>" : "") +
      "</div>" +
      (actions || "") +
      "</header>"
    );
  }
  function routePath() {
    return route.parts.length ? route.parts.join("/") : "";
  }
  function go(path) {
    location.hash = "#/" + path;
  }
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const q = raw.indexOf("?");
    const path = q < 0 ? raw : raw.slice(0, q);
    let parts;
    try {
      parts = path.split("/").filter(Boolean).map(decodeURIComponent);
    } catch (error) {
      parts = [];
    }
    route = {
      parts,
      query: new URLSearchParams(q < 0 ? "" : raw.slice(q + 1)),
    };
  }
  function showNotice() {
    const value = notice;
    notice = "";
    return value
      ? '<div class="notice" role="status">' + esc(value) + "</div>"
      : "";
  }
  function quickLinks(item) {
    const related = item.related || {};
    const urls = [
      related.skill && ["skills/" + related.skill, "Checklist skill"],
      related.guide && ["oncall/" + related.guide, "Panduan jaga"],
      related.drug && ["drugs/" + related.drug, "Drug reference"],
      related.question && ["qbank?topic=" + related.question, "Latihan soal"],
      related.case && ["cases/" + related.case, "Simulasi kasus"],
    ].filter(Boolean);
    return urls.length
      ? '<div class="quick-links">' +
          urls
            .map((entry) => link(entry[0], entry[1], "btn btn-soft"))
            .join("") +
          "</div>"
      : "";
  }
  function getStats() {
    const answered = Object.values(state.answers);
    const correct = answered.filter((entry) => entry.correct).length;
    const skillDone = Object.values(state.skillProgress).filter(
      (entry) => entry.status === 5,
    ).length;
    const readCount = Object.keys(state.read).filter(
      (id) => state.read[id],
    ).length;
    const total = C.questions.length;
    return {
      answered: answered.length,
      correct,
      accuracy: percent(correct, answered.length),
      readCount,
      totalDiseases: allDiseases().length,
      skillDone,
      totalSkills: C.skills.length,
    };
  }
  function allSearchItems() {
    return allDiseases()
      .map((x) => ({
        name: x.name,
        type: "Penyakit",
        stase: x.stase,
        path: "disease/" + x.id,
        keywords: x.summary,
      }))
      .concat(
        C.skills.map((x) => ({
          name: x.name,
          type: "Keterampilan",
          stase: x.stase,
          path: "skills/" + x.id,
          keywords: x.goal,
        })),
      )
      .concat(
        C.guides.map((x) => ({
          name: x.name,
          type: "Panduan jaga",
          stase: x.stase,
          path: "oncall/" + x.id,
          keywords: x.redflags,
        })),
      )
      .concat(
        C.drugs.map((x) => ({
          name: x.name,
          type: "Obat",
          stase: "",
          path: "drugs/" + x.id,
          keywords: x.category + " " + x.class + " " + x.indication,
        })),
      )
      .concat(
        C.stases.map((x) => ({
          name: x.name,
          type: "Stase",
          stase: x.id,
          path: "stase/" + x.id,
          keywords: x.focus,
        })),
      );
  }
  function search(query) {
    const q = query.trim().toLocaleLowerCase("id");
    if (!q) return [];
    return allSearchItems()
      .filter((item) =>
        (item.name + " " + item.type + " " + item.keywords)
          .toLocaleLowerCase("id")
          .includes(q),
      )
      .slice(0, 8);
  }
  function activeNav() {
    const key = route.parts[0] || "";
    if (key === "disease") return "stase";
    if (key === "search") return "";
    return key;
  }
  function sidebar() {
    const groups = navGroups
      .map(
        (group) =>
          '<div class="nav-group"><p class="nav-caption">' +
          esc(group.caption) +
          "</p>" +
          group.items
            .map(
              ([path, label, icon]) =>
                '<a class="nav-link ' +
                (activeNav() === path ? "active" : "") +
                '" href="#/' +
                path +
                '" title="' +
                esc(label) +
                '">' +
                '<span class="nav-icon nav-icon-outline">' +
                ICONS[icon] +
                '</span><span class="nav-icon nav-icon-filled">' +
                (ICONS_FILL[icon] || ICONS[icon]) +
                '</span><span class="nav-label">' +
                esc(label) +
                "</span></a>",
            )
            .join("") +
          "</div>",
      )
      .join("");
    return (
      '<aside class="sidebar" id="sidebar"><a class="brand" href="#/" aria-label="CoasMate beranda"><img class="brand-logo brand-logo-full" src="img/logokoas.svg" alt="CoasMate"><img class="brand-logo brand-logo-small" src="img/logokecil.png" alt=""></a>' +
      '<nav class="nav-scroll">' +
      groups +
      '</nav><div class="sidebar-footer"><div class="rotation-mini"><span class="tiny-label">ROTASI AKTIF</span><b>' +
      esc((stase(state.profile.rotation) || {}).short || "Pilih stase") +
      '</b><a href="#/rotation">Ubah rotasi</a></div>' +
      button(
        "collapse",
        state.profile.collapsed ? ICONS.panelRight : ICONS.panelLeft,
        "collapse-btn",
        'title="' +
          (state.profile.collapsed ? "Perlebar menu" : "Ciutkan menu") +
          '"',
      ) +
      button(
        "mobile-menu",
        ICONS.xMark,
        "collapse-btn mobile-sidebar-close",
        'title="Tutup navigasi" aria-label="Tutup navigasi" aria-expanded="true"',
      ) +
      "</div></aside>"
    );
  }
  function header() {
    return (
      '<header class="topbar"><div class="topbar-inner"><button class="mobile-menu" type="button" data-action="mobile-menu" aria-label="Buka navigasi" aria-expanded="false">' +
      ICONS.menu +
      "</button>" +
      '<div class="header-rotation"><span>ROTASI AKTIF</span><b>' +
      esc((stase(state.profile.rotation) || {}).name || "Pilih rotasi") +
      "</b></div>" +
      '<form class="global-search" data-form="search"><span class="search-icon">' +
      ICONS.search +
      '</span><input id="global-search" name="q" type="search" autocomplete="off" placeholder="Cari penyakit, obat, skill, panduan..." value="' +
      (route.parts[0] === "search" ? esc(route.query.get("q") || "") : "") +
      '"><kbd>⌘ K</kbd><div class="search-results" id="search-results" ' +
      (searchOpen && searchResults.length ? "" : "hidden") +
      ">" +
      searchResults
        .map(
          (item) =>
            '<a href="#/' +
            item.path +
            '"><b>' +
            esc(item.name) +
            "</b><small>" +
            esc(item.type) +
            (stase(item.stase) ? " · " + esc(stase(item.stase).short) : "") +
            "</small></a>",
        )
        .join("") +
      "</div></form>" +
      '<div class="top-actions">' +
      button(
        "theme",
        state.profile.theme === "dark" ? ICONS.sun : ICONS.moon,
        "theme-btn",
        'aria-label="Ganti tema" title="' +
          (state.profile.theme === "dark" ? "Mode terang" : "Mode gelap") +
          '"',
      ) +
      '<div class="account-menu-wrap"><button class="account-btn" type="button" data-action="profile-menu" aria-label="Menu profil" aria-haspopup="true" aria-expanded="false" title="Profil">' +
      ICONS.userCircle +
      '</button><div class="account-dropdown" id="account-dropdown" hidden><div class="account-identity"><b>' +
      esc(state.profile.name || "Pengguna") +
      "</b><small>" +
      esc(state.profile.email) +
      '</small></div><a href="#/settings">Pengaturan profil</a><button type="button" data-action="logout" title="Logout">' +
      ICONS.logout +
      "<span>Logout</span></button></div></div>" +
      "</div></div></header>"
    );
  }
  function dashboard() {
    const stats = getStats();
    const rotation = stase(state.profile.rotation) || C.stases[0];
    const recommended = allDiseases()
      .filter((item) => item.stase === rotation.id)
      .slice(0, 3);
    const last = Object.entries(state.read).sort(
      (a, b) => b[1].at - a[1].at,
    )[0];
    const lastItem = last && disease(last[0]);
    const pending = C.skills
      .filter(
        (item) =>
          item.stase === rotation.id &&
          (!state.skillProgress[item.id] ||
            state.skillProgress[item.id].status < 5),
      )
      .slice(0, 3);
    const guides = C.guides
      .filter((item) => item.stase === rotation.id)
      .slice(0, 2);
    return (
      pageHeader(
        "YOUR CLINICAL LEARNING SPACE",
        "Selamat datang" +
          (state.profile.name ? ", " + state.profile.name : "") +
          ".",
        "Belajar lebih terarah selama kepaniteraan klinik.",
        '<a href="#/rotation" class="btn btn-primary">Atur rotasi</a>',
      ) +
      '<section class="hero-card"><div><p class="eyebrow">ROTASI AKTIF</p><h2>' +
      esc(rotation.name) +
      "</h2><p>" +
      esc(rotation.focus) +
      '</p><a class="text-link" href="#/stase/' +
      rotation.id +
      '">Buka learning center</a></div><div class="hero-orbit"><span>' +
      percent(stats.readCount, stats.totalDiseases) +
      "%</span><small>materi dibaca</small></div></section>" +
      '<section class="stats-grid"><article class="stat-card"><span class="stat-icon">' +
      ICONS.clipboard +
      "</span><b>" +
      stats.answered +
      '</b><small>Soal dikerjakan</small></article><article class="stat-card"><span class="stat-icon">' +
      ICONS.dashboard +
      "</span><b>" +
      (stats.answered ? stats.accuracy + "%" : "—") +
      '</b><small>Akurasi jawaban</small></article><article class="stat-card"><span class="stat-icon">' +
      ICONS.bookOpen +
      "</span><b>" +
      stats.readCount +
      "/" +
      stats.totalDiseases +
      '</b><small>Materi dibaca</small></article><article class="stat-card"><span class="stat-icon">' +
      ICONS.sparkles +
      "</span><b>" +
      stats.skillDone +
      "/" +
      stats.totalSkills +
      "</b><small>Skill kompeten</small></article></section>" +
      '<div class="content-grid"><section class="panel"><div class="panel-heading"><div><p class="eyebrow">CONTINUE LEARNING</p><h2>Terakhir dipelajari</h2></div></div>' +
      (lastItem
        ? '<a class="list-row" href="#/disease/' +
          lastItem.id +
          '"><span class="list-symbol">' +
          ICONS.bookOpen +
          "</span><span><b>" +
          esc(lastItem.name) +
          "</b><small>" +
          esc((stase(lastItem.stase) || {}).short || "") +
          " · " +
          esc(last[1].date || "") +
          "</small></span>" +
          rowArrow() +
          "</a>"
        : '<p class="empty-note">Materi yang dibuka akan muncul di sini.</p>') +
      '</section><section class="panel"><div class="panel-heading"><div><p class="eyebrow">ROTASI</p><h2>Progress belajar</h2></div><a href="#/progress">Detail</a></div>' +
      progressBar(
        percent(stats.readCount, stats.totalDiseases),
        "Materi dibaca",
      ) +
      progressBar(
        percent(stats.skillDone, stats.totalSkills),
        "Skill kompeten",
      ) +
      progressBar(stats.accuracy, "Akurasi soal") +
      "</section></div>" +
      '<div class="content-grid"><section class="panel"><div class="panel-heading"><div><p class="eyebrow">PILIHAN UNTUKMU</p><h2>Materi rekomendasi</h2></div><a href="#/stase/' +
      rotation.id +
      '">Semua</a></div>' +
      (recommended.length
        ? recommended
            .map(
              (item) =>
                '<a class="list-row" href="#/disease/' +
                item.id +
                '"><span class="list-symbol">' +
                ICONS.bookOpen +
                "</span><span><b>" +
                esc(item.name) +
                "</b><small>" +
                esc(item.summary) +
                "</small></span>" +
                rowArrow() +
                "</a>",
            )
            .join("")
        : '<p class="empty-note">Belum ada materi untuk rotasi ini.</p>') +
      '</section><section class="panel"><div class="panel-heading"><div><p class="eyebrow">PRAKTIK KLINIS</p><h2>Skill yang perlu dilanjutkan</h2></div><a href="#/skills">Semua</a></div>' +
      (pending
        .map(
          (item) =>
            '<a class="list-row" href="#/skills/' +
            item.id +
            '"><span class="list-symbol">' +
            ICONS.clipboard +
            "</span><span><b>" +
            esc(item.name) +
            "</b><small>" +
            esc(
              (state.skillProgress[item.id] || {}).status
                ? [
                    "",
                    "Belum dipelajari",
                    "Teori dipelajari",
                    "Sudah mengamati",
                    "Dengan supervisi",
                    "Dinilai kompeten",
                  ][state.skillProgress[item.id].status]
                : "Belum dipelajari",
            ) +
            "</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") ||
        '<p class="empty-note">Semua skill rotasi ini sudah dicatat kompeten.</p>') +
      "</section></div>" +
      '<section class="panel"><div class="panel-heading"><div><p class="eyebrow">QUICK ACCESS</p><h2>Panduan jaga rotasi</h2></div><a href="#/oncall">Semua panduan</a></div>' +
      (guides.length
        ? guides
            .map(
              (item) =>
                '<a class="guide-row" href="#/oncall/' +
                item.id +
                '"><span class="urgency ' +
                (item.urgency === "time" ? "time" : "") +
                '">' +
                (item.urgency === "time" ? "SEGERA" : "PANDUAN") +
                "</span><b>" +
                esc(item.name) +
                "</b>" +
                rowArrow() +
                "</a>",
            )
            .join("")
        : '<p class="empty-note">Pilih rotasi untuk melihat panduan yang relevan.</p>') +
      "</section>"
    );
  }
  function rotationPage() {
    return (
      pageHeader(
        "PERSONALIZE YOUR LEARNING",
        "My Rotation",
        "Pilih rotasi aktif. Materi dan rekomendasi dashboard akan menyesuaikan.",
      ) +
      '<section class="rotation-grid">' +
      C.stases
        .map(
          (item) =>
            '<button class="rotation-card ' +
            (state.profile.rotation === item.id ? "selected" : "") +
            '" data-action="set-rotation" data-id="' +
            esc(item.id) +
            '"><span class="rotation-abbr">' +
            esc(item.short) +
            "</span><b>" +
            esc(item.name) +
            "</b><p>" +
            esc(item.focus) +
            '</p><span class="rotation-progress">' +
            Object.keys(state.read).filter(
              (id) => disease(id)?.stase === item.id,
            ).length +
            " materi dibaca</span></button>",
        )
        .join("") +
      "</section>"
    );
  }
  function stasePage(id) {
    const item = stase(id);
    if (!item) return notFound();
    const topics = allDiseases().filter((d) => d.stase === id);
    const skills = C.skills.filter((d) => d.stase === id);
    const guides = C.guides.filter((d) => d.stase === id);
    return (
      pageHeader(
        item.short + " · LEARNING CENTER",
        item.name,
        item.focus,
        button(
          "set-rotation",
          "Jadikan rotasi aktif",
          "btn btn-primary",
          'data-id="' + item.id + '"',
        ),
      ) +
      '<section class="panel"><p class="eyebrow">KOMPETENSI & ORIENTASI</p><h2>Fokus pembelajaran</h2><p>' +
      esc(item.focus) +
      '</p><p class="muted">Gunakan supervisi klinis, pedoman institusi, dan kewenangan mahasiswa. Konten ini adalah ringkasan belajar, bukan protokol klinis.</p></section>' +
      '<div class="content-grid"><section class="panel"><div class="panel-heading"><div><p class="eyebrow">DISEASE LIBRARY</p><h2>Materi penyakit</h2></div><span class="count-badge">' +
      topics.length +
      "</span></div>" +
      (topics
        .map(
          (d) =>
            '<a class="list-row" href="#/disease/' +
            d.id +
            '"><span class="list-symbol">' +
            ICONS.bookOpen +
            "</span><span><b>" +
            esc(d.name) +
            "</b><small>" +
            esc(d.summary) +
            "</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") ||
        '<p class="empty-note">Belum ada materi di rotasi ini.</p>') +
      '</section><section class="panel"><div class="panel-heading"><div><p class="eyebrow">CLINICAL SKILLS</p><h2>Checklist keterampilan</h2></div></div>' +
      skills
        .map(
          (skill) =>
            '<a class="list-row" href="#/skills/' +
            skill.id +
            '"><span class="list-symbol">' +
            ICONS.clipboard +
            "</span><span><b>" +
            esc(skill.name) +
            "</b><small>" +
            esc(skill.goal) +
            "</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") +
      "</section></div>" +
      '<section class="panel"><div class="panel-heading"><div><p class="eyebrow">ON-CALL QUICK GUIDE</p><h2>Panduan klinis</h2></div></div>' +
      guides
        .map(
          (guide) =>
            '<a class="guide-row" href="#/oncall/' +
            guide.id +
            '"><span class="urgency ' +
            (guide.urgency === "time" ? "time" : "") +
            '">' +
            (guide.urgency === "time" ? "SEGERA" : "PANDUAN") +
            "</span><b>" +
            esc(guide.name) +
            "</b>" +
            rowArrow() +
            "</a>",
        )
        .join("") +
      "</section>"
    );
  }
  function diseaseList() {
    const filter = route.query.get("stase") || "";
    const list = allDiseases().filter(
      (item) => !filter || item.stase === filter,
    );
    return (
      pageHeader(
        "REFERENCE LIBRARY",
        "Stase & Disease Library",
        "Jelajahi materi berdasarkan rotasi klinik.",
      ) +
      '<form class="filter-row" data-form="disease-filter"><label>Filter stase<select name="stase" class="input"><option value="">Semua stase</option>' +
      C.stases
        .map(
          (s) =>
            '<option value="' +
            s.id +
            '" ' +
            (filter === s.id ? "selected" : "") +
            ">" +
            esc(s.name) +
            "</option>",
        )
        .join("") +
      '</select></label><span class="muted">' +
      list.length +
      " materi tersedia</span></form>" +
      '<section class="rotation-grid">' +
      C.stases
        .map(
          (item) =>
            '<a class="rotation-card" href="#/stase/' +
            item.id +
            '"><span class="rotation-abbr">' +
            esc(item.short) +
            "</span><b>" +
            esc(item.name) +
            "</b><p>" +
            esc(item.focus) +
            '</p><span class="rotation-progress">' +
            allDiseases().filter((d) => d.stase === item.id).length +
            " materi</span></a>",
        )
        .join("") +
      "</section>" +
      '<section class="disease-grid">' +
      list
        .map(
          (item) =>
            '<a class="disease-card" href="#/disease/' +
            item.id +
            '"><span>' +
            esc((stase(item.stase) || {}).short || "") +
            "</span><h3>" +
            esc(item.name) +
            "</h3><p>" +
            esc(item.summary) +
            "</p><small>" +
            (state.read[item.id] ? "Sudah dibaca" : "Materi belajar") +
            "</small></a>",
        )
        .join("") +
      "</section>"
    );
  }
  function diseaseDetail(id) {
    const item = disease(id);
    if (!item) return notFound();
    const x = item.sections;
    const fields = [
      ["Definisi & klasifikasi", x.definition],
      ["Epidemiologi", x.epidemiology],
      ["Etiologi & faktor risiko", x.risks],
      ["Patofisiologi", x.pathophysiology],
      ["Manifestasi klinis & red flags", x.features],
      ["Anamnesis", x.history],
      ["Pemeriksaan fisik", x.exam],
      ["Pemeriksaan penunjang", x.tests],
      ["Diagnosis & diagnosis banding", x.diagnosis],
      ["Tatalaksana", x.management],
      ["Komplikasi & prognosis", x.complications],
      ["Clinical pearls", x.pearls],
      [
        "Edukasi pasien",
        x.education ||
          "Ajarkan rencana perawatan, kepatuhan pemeriksaan/obat, tanda bahaya yang perlu segera dilaporkan, dan kapan harus kembali ke fasilitas kesehatan.",
      ],
    ];
    const isBookmarked = state.bookmarks.includes("disease:" + item.id);
    return (
      '<p class="breadcrumb"><a href="#/stase/' +
      item.stase +
      '">' +
      esc((stase(item.stase) || {}).name || "") +
      "</a> / Disease library</p>" +
      pageHeader(
        "DISEASE LIBRARY",
        item.name,
        item.summary,
        '<div class="header-actions">' +
          button(
            "bookmark",
            isBookmarked
              ? ICONS.star + " Tersimpan"
              : ICONS.starOutline + " Simpan",
            "btn btn-soft",
            'data-key="disease:' + item.id + '"',
          ) +
          button(
            "mark-read",
            state.read[item.id] ? "Sudah dibaca" : "Tandai dibaca",
            "btn btn-primary",
            'data-id="' + item.id + '"',
          ) +
          "</div>",
      ) +
      '<div class="article-layout"><article>' +
      sections(fields) +
      '<section class="panel"><h2>Referensi pembelajaran</h2><ul class="reference-list">' +
      (item.sections.refs || [])
        .map((ref) => "<li>" + esc(ref) + "</li>")
        .join("") +
      '</ul><p class="small-muted">Verifikasi edisi terbaru dan protokol rumah sakit sebelum penerapan klinis.</p></section>' +
      '<section class="panel"><h2>Catatan pribadi</h2><textarea class="input note-input" data-note="disease:' +
      item.id +
      '" placeholder="Tulis catatan untuk belajar kembali...">' +
      esc(state.notes["disease:" + item.id] || "") +
      '</textarea><small class="small-muted">Tersimpan otomatis di browser ini.</small></section></article><aside class="article-aside"><section class="panel"><p class="eyebrow">TERHUBUNG</p><h3>Belajar lintas modul</h3>' +
      quickLinks(item) +
      '</section><section class="panel"><p class="eyebrow">PERSONAL PROGRESS</p>' +
      button(
        "mastered",
        state.mastered[item.id] ? "Sudah dikuasai" : "Tandai dikuasai",
        "btn btn-soft full-width",
        'data-id="' + item.id + '"',
      ) +
      "</section></aside></div>"
    );
  }
  function skillsPage(id) {
    if (id) {
      const item = C.skills.find((skill) => skill.id === id);
      if (!item) return notFound();
      const record = state.skillProgress[id] || {
        status: 1,
        date: "",
        count: 0,
        mentor: "",
        note: "",
      };
      return (
        '<p class="breadcrumb"><a href="#/skills">Clinical Skills</a> / ' +
        esc((stase(item.stase) || {}).short || "") +
        "</p>" +
        pageHeader("CLINICAL SKILLS CHECKLIST", item.name, item.goal) +
        '<div class="content-grid"><section class="panel"><h2>Panduan keterampilan</h2>' +
        sections([
          ["Tujuan", item.goal],
          ["Indikasi", item.indication],
          ["Alat dan bahan", item.equipment],
          ["Langkah terstruktur", item.steps],
          ["Hal yang perlu diperhatikan", item.caution],
          [
            "Komplikasi & pencegahan",
            "Kenali batas kompetensi, hentikan bila kondisi pasien memburuk, dan laporkan segera kepada pembimbing. Ikuti SOP fasilitas.",
          ],
        ]) +
        '</section><form class="panel skill-form" data-form="skill-save" data-id="' +
        id +
        '"><p class="eyebrow">CATATAN KOMPETENSI</p><h2>Progress pribadi</h2><label>Status kompetensi<select class="input" name="status">' +
        [
          "Belum dipelajari",
          "Sudah mempelajari teori",
          "Sudah mengamati prosedur",
          "Melakukan dengan supervisi",
          "Dinilai kompeten oleh pembimbing",
        ]
          .map(
            (text, i) =>
              '<option value="' +
              (i + 1) +
              '" ' +
              (record.status === i + 1 ? "selected" : "") +
              ">" +
              (i + 1) +
              ". " +
              text +
              "</option>",
          )
          .join("") +
        '</select></label><label>Tanggal pelaksanaan<input class="input" name="date" type="date" value="' +
        esc(record.date) +
        '"></label><label>Jumlah pengalaman<input class="input" name="count" type="number" min="0" value="' +
        esc(record.count) +
        '"></label><label>Pembimbing (opsional)<input class="input" name="mentor" maxlength="60" value="' +
        esc(record.mentor) +
        '"></label><label>Catatan pribadi<textarea class="input" name="note">' +
        esc(record.note) +
        '</textarea></label><p class="small-muted">Status kompeten hanya dicatat setelah penilaian pembimbing.</p><button class="btn btn-primary" type="submit">Simpan progress</button></form></div>'
      );
    }
    const filter = route.query.get("stase") || "";
    const list = C.skills.filter((item) => !filter || item.stase === filter);
    const competent = list.filter(
      (item) => (state.skillProgress[item.id] || {}).status === 5,
    ).length;
    return (
      pageHeader(
        "PRACTICE & COMPETENCY",
        "Clinical Skills Checklist",
        "Catat paparan dan progres keterampilan. Kompetensi hanya diakui setelah dinilai pembimbing.",
      ) +
      '<form class="filter-row" data-form="skill-filter"><label>Stase<select name="stase" class="input"><option value="">Semua stase</option>' +
      C.stases
        .map(
          (s) =>
            '<option value="' +
            s.id +
            '" ' +
            (filter === s.id ? "selected" : "") +
            ">" +
            esc(s.name) +
            "</option>",
        )
        .join("") +
      '</select></label><span class="muted">' +
      competent +
      " / " +
      list.length +
      " kompeten</span></form>" +
      '<section class="panel">' +
      progressBar(percent(competent, list.length), "Kompetensi terverifikasi") +
      "</section>" +
      '<div class="content-grid">' +
      C.stases
        .filter((s) => !filter || s.id === filter)
        .map((s) => {
          const group = list.filter((skill) => skill.stase === s.id);
          return (
            '<section class="panel"><div class="panel-heading"><div><p class="eyebrow">' +
            esc(s.short) +
            "</p><h2>" +
            esc(s.name) +
            "</h2></div>" +
            pill(
              group.filter(
                (skill) => (state.skillProgress[skill.id] || {}).status === 5,
              ).length +
                "/" +
                group.length,
              "soft",
            ) +
            "</div>" +
            group
              .map(
                (skill) =>
                  '<a class="list-row" href="#/skills/' +
                  skill.id +
                  '"><span class="list-symbol">' +
                  ICONS.clipboard +
                  "</span><span><b>" +
                  esc(skill.name) +
                  "</b><small>" +
                  esc(
                    (state.skillProgress[skill.id] || {}).status
                      ? [
                          "",
                          "Belum dipelajari",
                          "Teori dipelajari",
                          "Sudah mengamati",
                          "Dengan supervisi",
                          "Dinilai kompeten",
                        ][state.skillProgress[skill.id].status]
                      : "Belum dipelajari",
                  ) +
                  "</small></span>" +
                  rowArrow() +
                  "</a>",
              )
              .join("") +
            "</section>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function oncallPage(id) {
    if (id) {
      const item = C.guides.find((guide) => guide.id === id);
      if (!item) return notFound();
      return (
        '<p class="breadcrumb"><a href="#/oncall">On-call Guide</a> / ' +
        esc((stase(item.stase) || {}).short || "") +
        "</p>" +
        pageHeader(
          "ON-CALL QUICK GUIDE",
          item.name,
          "Ringkasan edukasi untuk pengenalan dini; ikuti protokol lokal dan supervisi dokter.",
        ) +
        '<section class="alert ' +
        (item.urgency === "time" ? "alert-danger" : "alert-warn") +
        '"><b>' +
        (item.urgency === "time"
          ? "TIME-SENSITIVE · eskalasi segera"
          : "PERLU PENILAIAN KLINIS") +
        "</b><p><strong>Red flags:</strong> " +
        esc(item.redflags) +
        "</p></section>" +
        '<section class="panel"><h2>Approach awal</h2><ol class="step-list">' +
        item.approach
          .split(";")
          .map((step) => "<li>" + esc(step.trim()) + "</li>")
          .join("") +
        '</ol><p class="small-muted">Tindakan invasif, obat, dan keputusan terapi hanya dilakukan oleh tenaga berwenang berdasarkan instruksi dan protokol fasilitas.</p></section>' +
        '<section class="panel"><h2>Rujukan lintas modul</h2><div class="quick-links"><a class="btn btn-soft" href="#/stase/' +
        item.stase +
        '">Learning center ' +
        esc((stase(item.stase) || {}).short || "") +
        '</a><a class="btn btn-soft" href="#/skills">Clinical skills</a><a class="btn btn-soft" href="#/qbank">Latihan soal</a></div></section>'
      );
    }
    const filter = route.query.get("stase") || "";
    const guides = C.guides.filter((item) => !filter || item.stase === filter);
    return (
      pageHeader(
        "FAST ACCESS FOR CLINICAL DUTY",
        "On-call Quick Guide",
        "Kenali red flags, lakukan penilaian awal, dan eskalasi ke dokter senior.",
      ) +
      '<form class="filter-row" data-form="guide-filter"><label>Filter stase<select class="input" name="stase"><option value="">Semua stase</option>' +
      C.stases
        .map(
          (s) =>
            '<option value="' +
            s.id +
            '" ' +
            (filter === s.id ? "selected" : "") +
            ">" +
            esc(s.name) +
            "</option>",
        )
        .join("") +
      '</select></label><span class="muted">Panduan edukasi · bukan pengganti protokol IGD</span></form>' +
      '<section class="guide-grid">' +
      guides
        .map(
          (item) =>
            '<a class="guide-card" href="#/oncall/' +
            item.id +
            '"><span class="urgency ' +
            (item.urgency === "time" ? "time" : "") +
            '">' +
            (item.urgency === "time" ? "SEGERA" : "PENILAIAN") +
            '</span><span class="guide-stase">' +
            esc((stase(item.stase) || {}).short || "") +
            "</span><h3>" +
            esc(item.name) +
            "</h3><p>" +
            esc(item.redflags) +
            '</p><span class="text-link">Buka panduan</span></a>',
        )
        .join("") +
      "</section>"
    );
  }
  function drugsPage(id) {
    if (id === "calc") return doseCalculator();
    if (id) {
      const item = C.drugs.find((drug) => drug.id === id);
      if (!item) return notFound();
      const bookmarked = state.bookmarks.includes("drug:" + item.id);
      return (
        '<p class="breadcrumb"><a href="#/drugs">Drug Reference</a> / ' +
        esc(item.category) +
        "</p>" +
        pageHeader(
          "DRUG REFERENCE",
          item.name,
          item.class,
          button(
            "bookmark",
            bookmarked
              ? ICONS.star + " Tersimpan"
              : ICONS.starOutline + " Simpan",
            "btn btn-soft",
            'data-key="drug:' + item.id + '"',
          ),
        ) +
        '<section class="alert alert-warn"><b>Verifikasi sebelum penggunaan.</b><p>Ringkasan ini bukan instruksi terapi. Pastikan diagnosis, sediaan, dosis, rute, kontraindikasi, interaksi, fungsi organ, dan instruksi dokter.</p></section>' +
        sections([
          ["Golongan", item.class],
          ["Indikasi", item.indication],
          ["Dosis dewasa", item.adult],
          ["Dosis anak", item.pediatric],
          ["Peringatan & monitoring", item.warnings],
        ]) +
        '<section class="panel"><h2>Hitung dosis berbasis input</h2><p class="muted">Kalkulator generik; tidak merekomendasikan dosis obat. Masukkan nilai yang sudah diverifikasi dokter/pedoman.</p><a class="btn btn-primary" href="#/drugs/calc">Buka kalkulator</a></section>'
      );
    }
    const q = (route.query.get("q") || "").toLowerCase();
    const list = C.drugs.filter(
      (item) =>
        !q ||
        (
          item.name +
          " " +
          item.category +
          " " +
          item.class +
          " " +
          item.indication
        )
          .toLowerCase()
          .includes(q),
    );
    return (
      pageHeader(
        "REFERENCE & SAFETY",
        "Drug Reference",
        "Cari berdasarkan nama generik atau golongan. Selalu verifikasi dengan pedoman dan dokter penanggung jawab.",
        '<a href="#/drugs/calc" class="btn btn-primary">Kalkulator dosis</a>',
      ) +
      '<form class="filter-row" data-form="drug-search"><label>Cari obat<input class="input" name="q" value="' +
      esc(q) +
      '" placeholder="Nama generik, golongan, indikasi..."></label><span class="muted">' +
      list.length +
      " obat contoh</span></form>" +
      '<section class="drug-grid">' +
      list
        .map(
          (item) =>
            '<a class="drug-card" href="#/drugs/' +
            item.id +
            '"><span>' +
            esc(item.category) +
            "</span><h3>" +
            esc(item.name) +
            "</h3><p>" +
            esc(item.class) +
            "</p><small>" +
            esc(item.indication) +
            "</small></a>",
        )
        .join("") +
      "</section>" +
      '<p class="small-muted">Database ini adalah katalog starter terbatas. Untuk keputusan klinis, cek formularium, label resmi, fungsi organ, kehamilan, interaksi, dan protokol lokal.</p>'
    );
  }
  function doseCalculator() {
    const weight = Number(route.query.get("weight")) || "";
    return (
      pageHeader(
        "EDUCATIONAL TOOL",
        "Kalkulator dosis berbasis berat",
        "Alat hitung generik; bukan rekomendasi dosis dan tidak menggantikan pemeriksaan klinis.",
      ) +
      '<section class="alert alert-danger"><b>PERINGATAN KESELAMATAN</b><p>Dosis dan konsentrasi wajib diperoleh dari resep/pedoman yang diverifikasi dokter. Hasil hanya aritmetika; periksa dosis maksimum, interval, usia, fungsi organ, sediaan, dan satuan.</p></section>' +
      '<form class="panel calculator" data-form="dose-calc"><div class="form-grid"><label>Berat badan (kg)<input class="input" name="weight" type="number" min="0" step="0.1" value="' +
      esc(weight) +
      '" required></label><label>Dosis terverifikasi (mg/kg/dosis)<input class="input" name="dose" type="number" min="0" step="any" required></label><label>Dosis maksimum (mg/dosis, opsional)<input class="input" name="max" type="number" min="0" step="any"></label><label>Konsentrasi sediaan (mg/mL, opsional)<input class="input" name="concentration" type="number" min="0" step="any"></label></div><button class="btn btn-primary" type="submit">Hitung aritmetika</button>' +
      (route.query.has("result")
        ? '<div class="calc-result"><b>Hasil hitung</b><p>' +
          esc(route.query.get("result")) +
          "</p><small>Periksa ulang seluruh input dan konfirmasikan dengan dokter sebelum tindakan apa pun.</small></div>"
        : "") +
      "</form>"
    );
  }
  function questionPage() {
    const mode = route.query.get("mode");
    if (mode === "practice" || mode === "exam") return quizPage(mode);
    const filter = route.query.get("stase") || "";
    const topic = route.query.get("topic") || "";
    const list = C.questions.filter(
      (q) => (!filter || q.stase === filter) && (!topic || q.topic === topic),
    );
    const stats = getStats();
    return (
      pageHeader(
        "ASSESSMENT & RECALL",
        "Question Bank",
        "Latihan klinis dengan pembahasan; jawaban dibuka setelah kamu memilih.",
      ) +
      '<section class="panel"><form class="form-grid" data-form="quiz-start"><label>Stase<select class="input" name="stase"><option value="">Semua stase</option>' +
      C.stases
        .map(
          (s) =>
            '<option value="' +
            s.id +
            '" ' +
            (s.id === filter ? "selected" : "") +
            ">" +
            esc(s.name) +
            "</option>",
        )
        .join("") +
      '</select></label><label>Topik<select class="input" name="topic"><option value="">Semua topik</option>' +
      allDiseases()
        .map(
          (d) =>
            '<option value="' +
            d.id +
            '" ' +
            (d.id === topic ? "selected" : "") +
            ">" +
            esc(d.name) +
            "</option>",
        )
        .join("") +
      '</select></label><label>Mode<select class="input" name="mode"><option value="practice">Latihan · feedback langsung</option><option value="exam">Ujian · tanpa feedback sampai selesai</option></select></label><div class="quiz-start"><b>' +
      list.length +
      ' soal tersedia</b><button class="btn btn-primary" type="submit" ' +
      (list.length ? "" : "disabled") +
      ">Mulai sesi</button></div></form></section>" +
      '<section class="stats-grid compact"><article class="stat-card"><b>' +
      stats.answered +
      '</b><small>Soal dijawab</small></article><article class="stat-card"><b>' +
      (stats.answered ? stats.accuracy + "%" : "—") +
      '</b><small>Akurasi</small></article><article class="stat-card"><b>' +
      state.exams.length +
      "</b><small>Sesi ujian</small></article></section>" +
      '<section class="panel"><div class="panel-heading"><h2>Topik tersedia</h2><span class="count-badge">' +
      list.length +
      "</span></div>" +
      list
        .map(
          (q) =>
            '<div class="question-summary"><span>' +
            esc((stase(q.stase) || {}).short || "") +
            " · " +
            esc(q.level) +
            "</span><b>" +
            esc(q.question) +
            "</b><small>" +
            esc(q.type) +
            "</small></div>",
        )
        .join("") +
      "</section>"
    );
  }
  function quizPage(mode) {
    const ids = (route.query.get("ids") || "").split(",").filter(Boolean);
    if (!quiz || quiz.mode !== mode || quiz.ids.join(",") !== ids.join(",")) {
      quiz = {
        mode,
        ids,
        index: 0,
        selected: {},
        flags: {},
        submitted: false,
        started: Date.now(),
      };
    }
    const questions = quiz.ids
      .map((id) => C.questions.find((item) => item.id === id))
      .filter(Boolean);
    if (!questions.length)
      return (
        pageHeader(
          "QUESTION BANK",
          "Sesi kosong",
          "Tidak ada soal yang cocok.",
        ) + '<a href="#/qbank" class="btn">Kembali ke bank soal</a>'
      );
    const current = questions[Math.min(quiz.index, questions.length - 1)];
    const answer = quiz.selected[current.id];
    const remaining = Math.max(
      0,
      Math.ceil((20 * 60 * 1000 - (Date.now() - quiz.started)) / 1000),
    );
    const done = quiz.submitted || (mode === "exam" && remaining === 0);
    if (done && !quiz.submitted) submitQuiz(questions);
    const progress = percent(
      Object.keys(quiz.selected).length,
      questions.length,
    );
    const options = current.options
      .map((option, i) => {
        let cls = "";
        if (answer !== undefined && (mode === "practice" || quiz.submitted))
          cls =
            i === current.answer ? "correct" : answer === i ? "incorrect" : "";
        return (
          '<button type="button" class="answer-option ' +
          cls +
          (answer === i ? " chosen" : "") +
          '" data-action="quiz-answer" data-index="' +
          i +
          '" ' +
          (answer !== undefined || done ? "disabled" : "") +
          '><span class="answer-letter">' +
          "ABCDE"[i] +
          "</span><span>" +
          esc(option) +
          "</span></button>"
        );
      })
      .join("");
    const review =
      answer !== undefined && (mode === "practice" || done)
        ? '<section class="answer-explanation"><b>' +
          (answer === current.answer ? "Tepat" : "Belum tepat") +
          "</b><p>" +
          esc(current.explanation) +
          "</p></section>"
        : "";
    return (
      pageHeader(
        mode === "exam" ? "EXAM MODE" : "PRACTICE MODE",
        mode === "exam" ? "Sesi ujian" : "Latihan soal",
        mode === "exam"
          ? "Timer 20 menit · jawaban dan pembahasan muncul setelah dikumpulkan."
          : "Pilih jawaban untuk melihat pembahasan langsung.",
        '<span class="timer" id="quiz-timer">' +
          (mode === "exam" ? formatTime(remaining) : "Latihan") +
          "</span>",
      ) +
      '<section class="panel quiz-panel">' +
      progressBar(progress, "Progres sesi") +
      '<div class="quiz-meta"><span>' +
      esc((stase(current.stase) || {}).short || "") +
      " · " +
      esc(current.level) +
      " · " +
      esc(current.type) +
      "</span><span>Soal " +
      (quiz.index + 1) +
      " / " +
      questions.length +
      "</span></div><h2>" +
      esc(current.question) +
      '</h2><div class="answer-list">' +
      options +
      "</div>" +
      review +
      '<div class="quiz-controls">' +
      (quiz.index > 0
        ? button("quiz-prev", "Sebelumnya", "btn btn-soft")
        : "<span></span>") +
      (mode === "exam" && !done
        ? button(
            "quiz-flag",
            quiz.flags[current.id]
              ? ICONS.star + " Ditandai"
              : ICONS.starOutline + " Tandai review",
            "btn btn-soft",
          )
        : "") +
      (done
        ? quiz.index < questions.length - 1
          ? button(
              "quiz-next",
              "Lihat pembahasan berikutnya",
              "btn btn-primary",
            )
          : '<a href="#/qbank" class="btn btn-primary">Sesi selesai · kembali</a>'
        : mode === "exam"
          ? quiz.index < questions.length - 1
            ? button("quiz-next", "Berikutnya", "btn btn-primary")
            : button("quiz-submit", "Kumpulkan ujian", "btn btn-primary")
          : answer !== undefined
            ? quiz.index < questions.length - 1
              ? button("quiz-next", "Soal berikutnya", "btn btn-primary")
              : '<a href="#/qbank" class="btn btn-primary">Akhiri latihan</a>'
            : "") +
      "</div></section>" +
      (mode === "exam"
        ? '<section class="panel"><h3>Navigasi soal</h3><div class="question-nav">' +
          questions
            .map((q, i) =>
              button(
                "quiz-jump",
                String(i + 1) + (quiz.flags[q.id] ? " " + ICONS.star : ""),
                "question-number " +
                  (i === quiz.index ? "current " : "") +
                  (quiz.selected[q.id] !== undefined ? "answered" : ""),
                'data-index="' + i + '"',
              ),
            )
            .join("") +
          "</div></section>"
        : "")
    );
  }
  function formatTime(seconds) {
    return (
      Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
    );
  }
  function submitQuiz(questions) {
    if (quiz.submitted) return;
    quiz.submitted = true;
    const correct = questions.filter(
      (q) => quiz.selected[q.id] === q.answer,
    ).length;
    state.exams.push({
      date: today(),
      total: questions.length,
      correct,
      percent: percent(correct, questions.length),
      mode: quiz.mode,
    });
    save();
  }
  function casesPage(id) {
    if (!id)
      return (
        pageHeader(
          "CLINICAL REASONING",
          "Clinical Case Simulation",
          "Kasus bertahap untuk berlatih mengambil keputusan dengan aman.",
        ) +
        '<section class="case-grid">' +
        C.cases
          .map(
            (item) =>
              '<a class="case-card" href="#/cases/' +
              item.id +
              '"><span>' +
              esc((stase(item.stase) || {}).short || "") +
              " · " +
              esc(item.difficulty) +
              "</span><h3>" +
              esc(item.name) +
              "</h3><p>" +
              esc(item.debrief) +
              "</p><b>" +
              (state.caseRuns[item.id]
                ? "Skor terakhir " + state.caseRuns[item.id].score + "%"
                : "Belum dicoba") +
              "</b></a>",
          )
          .join("") +
        "</section>"
      );
    const item = C.cases.find((c) => c.id === id);
    if (!item) return notFound();
    const run = state.caseRuns[id] || {
      stage: 0,
      answers: [],
      completed: false,
    };
    const stage = item.stages[Math.min(run.stage, item.stages.length - 1)];
    const correct = run.answers.filter((entry) => entry.correct).length;
    const score = percent(correct, item.stages.length);
    return (
      '<p class="breadcrumb"><a href="#/cases">Clinical Case Simulation</a> / ' +
      esc((stase(item.stase) || {}).short || "") +
      "</p>" +
      pageHeader(
        "CASE SIMULATION",
        item.name,
        (stase(item.stase) || {}).name + " · " + item.difficulty,
      ) +
      (run.completed
        ? '<section class="panel case-result"><p class="eyebrow">CASE DEBRIEF</p><div class="score-ring">' +
          score +
          "%</div><h2>Penalaran klinis</h2><p>" +
          esc(item.debrief) +
          '</p><a class="btn btn-soft" href="#/disease/' +
          item.topic +
          '">Review materi terkait</a> ' +
          button("case-restart", "Ulangi kasus", "btn btn-primary") +
          "</section>"
        : '<section class="panel"><div class="quiz-meta"><span>Tahap ' +
          (run.stage + 1) +
          " dari " +
          item.stages.length +
          "</span><span>" +
          esc((stase(item.stase) || {}).short || "") +
          "</span></div><h2>" +
          esc(stage.title) +
          '</h2><p class="case-prompt">' +
          esc(stage.prompt) +
          '</p><div class="answer-list">' +
          stage.options
            .map((option, index) => {
              const chosen = run.answers[run.stage];
              const cls = chosen
                ? option.correct
                  ? "correct"
                  : chosen.index === index
                    ? "incorrect"
                    : ""
                : "";
              return (
                '<button type="button" class="answer-option ' +
                cls +
                '" data-action="case-answer" data-index="' +
                index +
                '" ' +
                (chosen ? "disabled" : "") +
                '><span class="answer-letter">' +
                "ABC"[index] +
                "</span><span>" +
                esc(option.text) +
                "</span></button>"
              );
            })
            .join("") +
          (run.answers[run.stage]
            ? '<p class="answer-explanation">' +
              (run.answers[run.stage].correct ? "Tepat. " : "Belum tepat. ") +
              "Pilih langkah yang aman dan eskalasi sesuai kondisi pasien.</p>" +
              button(
                "case-next",
                run.stage === item.stages.length - 1
                  ? "Lihat debrief"
                  : "Lanjut tahap",
                "btn btn-primary",
              )
            : "") +
          "</section>") +
      '<p class="small-muted">Simulasi edukasi, bukan panduan tindakan mandiri. Keputusan klinis nyata memerlukan dokter pembimbing.</p>'
    );
  }
  function reviewPage() {
    const due = C.cards.filter(
      (card) =>
        !state.cards[card.id] ||
        !state.cards[card.id].due ||
        state.cards[card.id].due <= today(),
    );
    const selected =
      C.cards.find((card) => card.id === route.query.get("card")) ||
      due[0] ||
      C.cards[0];
    const item = selected;
    return (
      pageHeader(
        "HIGH-YIELD RECALL",
        "Quick Review & Flashcards",
        "Ulangi materi dengan interval berdasarkan penilaian mandiri.",
      ) +
      '<div class="review-stats"><span>' +
      due.length +
      " kartu siap dipelajari</span><span>" +
      C.cards.length +
      " kartu tersedia</span></div>" +
      (item
        ? '<section class="flashcard"><p class="eyebrow">FLASHCARD · ' +
          esc((disease(item.topic) || {}).name || "KLINIS") +
          "</p><h2>" +
          esc(item.front) +
          "</h2>" +
          (route.query.get("show") === "1"
            ? '<div class="flashcard-answer"><p>' +
              esc(item.back) +
              '</p><div class="rating-row">' +
              [0, 1, 2, 3]
                .map((n) =>
                  button(
                    "card-rate",
                    ["Lupa", "Sulit", "Baik", "Mudah"][n],
                    "btn btn-soft",
                    'data-rating="' + n + '" data-id="' + item.id + '"',
                  ),
                )
                .join("") +
              "</div></div>"
            : button("card-show", "Lihat jawaban", "btn btn-primary")) +
          '<div class="flashcard-nav">' +
          C.cards
            .map(
              (card) =>
                '<a class="' +
                (card.id === item.id ? "selected" : "") +
                '" href="#/review?card=' +
                card.id +
                '">' +
                esc((disease(card.topic) || {}).name || card.id) +
                "</a>",
            )
            .join("") +
          "</div></section>"
        : '<section class="panel">Belum ada flashcard.</section>') +
      '<section class="panel"><h2>Ringkasan cepat</h2><div class="disease-grid">' +
      allDiseases()
        .map(
          (d) =>
            '<a class="disease-card" href="#/disease/' +
            d.id +
            '"><span>' +
            esc((stase(d.stase) || {}).short || "") +
            "</span><h3>" +
            esc(d.name) +
            "</h3><p>" +
            esc(d.sections.pearls) +
            "</p></a>",
        )
        .join("") +
      "</div></section>"
    );
  }
  function progressPage() {
    const stats = getStats();
    const errors = Object.entries(state.answers).filter(
      ([, answer]) => !answer.correct,
    ).length;
    const topics = {};
    Object.entries(state.answers).forEach(([qid, answer]) => {
      const question = C.questions.find((q) => q.id === qid);
      if (!question) return;
      topics[question.topic] = topics[question.topic] || { total: 0, wrong: 0 };
      topics[question.topic].total++;
      if (!answer.correct) topics[question.topic].wrong++;
    });
    return (
      pageHeader(
        "YOUR LEARNING DATA",
        "My Progress",
        "Progress tersimpan otomatis pada browser yang sedang digunakan.",
      ) +
      '<section class="stats-grid"><article class="stat-card"><b>' +
      stats.readCount +
      "/" +
      stats.totalDiseases +
      '</b><small>Materi dibaca</small></article><article class="stat-card"><b>' +
      Object.keys(state.mastered).length +
      '</b><small>Materi dikuasai</small></article><article class="stat-card"><b>' +
      stats.answered +
      '</b><small>Soal dikerjakan</small></article><article class="stat-card"><b>' +
      errors +
      "</b><small>Jawaban salah</small></article></section>" +
      '<div class="content-grid"><section class="panel"><h2>Progress per stase</h2>' +
      C.stases
        .map((s) => {
          const list = allDiseases().filter((d) => d.stase === s.id);
          const read = list.filter((d) => state.read[d.id]).length;
          const skills = C.skills.filter((skill) => skill.stase === s.id);
          const completed = skills.filter(
            (skill) => (state.skillProgress[skill.id] || {}).status === 5,
          ).length;
          return (
            '<div class="stase-progress"><div><b>' +
            esc(s.name) +
            "</b><small>" +
            read +
            "/" +
            list.length +
            " materi · " +
            completed +
            "/" +
            skills.length +
            " kompetensi</small></div>" +
            progressBar(percent(read, list.length), "Materi dibaca") +
            "</div>"
          );
        })
        .join("") +
      '</section><section class="panel"><h2>Topik untuk diulang</h2>' +
      (Object.entries(topics)
        .sort((a, b) => b[1].wrong - a[1].wrong)
        .map(
          ([id, value]) =>
            '<a class="list-row" href="#/disease/' +
            id +
            '"><span><b>' +
            esc((disease(id) || {}).name || id) +
            "</b><small>" +
            value.wrong +
            " salah dari " +
            value.total +
            " jawaban</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") ||
        '<p class="empty-note">Kerjakan soal untuk melihat analisis topik.</p>') +
      "</section></div>" +
      '<section class="panel"><div class="panel-heading"><h2>Riwayat ujian</h2><a href="#/qbank">Mulai ujian</a></div>' +
      (state.exams
        .slice()
        .reverse()
        .map(
          (exam) =>
            '<div class="list-row"><span><b>' +
            esc(exam.date) +
            " · " +
            (exam.mode === "exam" ? "Ujian" : "Latihan") +
            "</b><small>" +
            exam.correct +
            "/" +
            exam.total +
            " benar</small></span>" +
            pill(exam.percent + "%", exam.percent >= 70 ? "success" : "soft") +
            "</div>",
        )
        .join("") || '<p class="empty-note">Belum ada sesi tersimpan.</p>') +
      "</section>"
    );
  }
  function bookmarksPage() {
    const saved = state.bookmarks
      .map((key) => {
        const [type, id] = key.split(":");
        if (type === "disease")
          return (
            disease(id) && {
              path: "disease/" + id,
              name: disease(id).name,
              type: "Materi penyakit",
            }
          );
        if (type === "drug") {
          const item = C.drugs.find((d) => d.id === id);
          return item && { path: "drugs/" + id, name: item.name, type: "Obat" };
        }
        if (type === "guide") {
          const item = C.guides.find((d) => d.id === id);
          return (
            item && {
              path: "oncall/" + id,
              name: item.name,
              type: "Panduan jaga",
            }
          );
        }
        return null;
      })
      .filter(Boolean);
    return (
      pageHeader(
        "SAVED FOR LATER",
        "Bookmarks",
        "Materi dan referensi yang ingin kamu temukan kembali.",
      ) +
      '<section class="panel">' +
      (saved
        .map(
          (item) =>
            '<a class="list-row" href="#/' +
            item.path +
            '"><span><b>' +
            esc(item.name) +
            "</b><small>" +
            esc(item.type) +
            "</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") ||
        '<p class="empty-note">Belum ada bookmark. Simpan materi dari halaman detail.</p>') +
      "</section>"
    );
  }
  function loginPage() {
    return (
      '<div class="auth-layout"><section class="auth-card"><img class="auth-logo" src="img/logokoas.svg" alt="CoasMate"><p class="eyebrow">AKUN PEMBELAJARAN</p><h1>Masuk ke CoasMate</h1><p class="muted">Gunakan email untuk menyimpan identitas profil di perangkat ini.</p>' +
      '<form class="auth-form" data-form="login"><label>Email<input class="input" name="email" type="email" autocomplete="email" required placeholder="Input your Gmail address"></label><label>Password<input class="input" name="password" type="password" autocomplete="current-password" required minlength="6" placeholder="Input your password"></label><button class="btn btn-primary full-width" type="submit">Masuk</button></form>' +
      "</section></div>"
    );
  }
  function settingsPage() {
    return (
      pageHeader(
        "PREFERENCES & DATA",
        "Settings",
        "Atur profil lokal, tampilan, dan data belajar.",
      ) +
      '<div class="content-grid"><form class="panel" data-form="settings"><h2>Profil belajar</h2><label>Nama panggilan<input class="input" name="name" maxlength="60" value="' +
      esc(state.profile.name) +
      '"></label><label>Email<input class="input" name="email" type="email" value="' +
      esc(state.profile.email) +
      '" placeholder="nama@email.com"></label><label>Rotasi aktif<select class="input" name="rotation">' +
      C.stases
        .map(
          (s) =>
            '<option value="' +
            s.id +
            '" ' +
            (state.profile.rotation === s.id ? "selected" : "") +
            ">" +
            esc(s.name) +
            "</option>",
        )
        .join("") +
      '</select></label><label>Tampilan<select class="input" name="theme"><option value="light" ' +
      (state.profile.theme === "light" ? "selected" : "") +
      '>Terang</option><option value="dark" ' +
      (state.profile.theme === "dark" ? "selected" : "") +
      '>Gelap</option></select></label><button class="btn btn-primary" type="submit">Simpan pengaturan</button></form>' +
      '<section class="panel"><h2>Privasi & penyimpanan</h2><p>Progress dan catatan tersimpan di localStorage browser ini. Data tidak disinkronkan ke perangkat lain atau server.</p><p class="small-muted">Hindari menyimpan identitas pasien atau data kesehatan yang dapat mengidentifikasi seseorang.</p>' +
      button("export", "Unduh backup JSON", "btn btn-soft") +
      " " +
      button("reset", "Hapus seluruh data lokal", "btn btn-danger") +
      "</section></div>" +
      '<section class="panel"><p class="eyebrow">CONTENT MANAGEMENT</p><h2>Tambahkan materi pribadi</h2><p class="muted">Konten tambahan hanya tersimpan di browser ini. Masukkan ringkasan edukasi tanpa data pasien.</p><a class="btn btn-soft" href="#/admin">Buka content manager</a></section>'
    );
  }
  function adminPage() {
    return (
      pageHeader(
        "LOCAL CONTENT MANAGEMENT",
        "Content Manager",
        "Tambah ringkasan materi yang disimpan lokal. Untuk publikasi, konten medis perlu ditinjau dan diberi referensi.",
      ) +
      '<form class="panel form-grid" data-form="add-disease"><label>Nama materi<input class="input" name="name" required maxlength="100"></label><label>Stase<select class="input" name="stase">' +
      C.stases
        .map((s) => '<option value="' + s.id + '">' + esc(s.name) + "</option>")
        .join("") +
      '</select></label><label class="wide">Ringkasan<input class="input" name="summary" required maxlength="240"></label><label class="wide">Catatan belajar<textarea class="input" name="content" required></textarea></label><label class="wide">Referensi (wajib untuk konten medis)<input class="input" name="reference" required maxlength="240"></label><button class="btn btn-primary" type="submit">Simpan materi lokal</button></form>' +
      '<section class="panel"><h2>Materi lokal</h2>' +
      (state.customDiseases
        .map(
          (item) =>
            '<div class="list-row"><span><b>' +
            esc(item.name) +
            "</b><small>" +
            esc((stase(item.stase) || {}).short || "") +
            " · " +
            esc(item.sections.refs[0]) +
            "</small></span>" +
            button(
              "delete-custom",
              "Hapus",
              "btn btn-danger",
              'data-id="' + item.id + '"',
            ) +
            "</div>",
        )
        .join("") || '<p class="empty-note">Belum ada materi tambahan.</p>') +
      "</section>"
    );
  }
  function searchPage(q) {
    const results = search(q);
    return (
      pageHeader(
        "GLOBAL SEARCH",
        'Hasil pencarian "' + q + '"',
        results.length + " hasil ditemukan.",
      ) +
      '<section class="panel">' +
      results
        .map(
          (item) =>
            '<a class="list-row" href="#/' +
            item.path +
            '"><span class="list-symbol">' +
            ICONS.search +
            "</span><span><b>" +
            esc(item.name) +
            "</b><small>" +
            esc(item.type) +
            (stase(item.stase) ? " · " + esc(stase(item.stase).name) : "") +
            "</small></span>" +
            rowArrow() +
            "</a>",
        )
        .join("") +
      (results.length
        ? ""
        : '<p class="empty-note">Coba kata kunci lain, misalnya “diabetes”, “stroke”, “obat”, atau nama stase.</p>') +
      "</section>"
    );
  }
  function notFound() {
    return (
      pageHeader(
        "404 · HALAMAN TIDAK DITEMUKAN",
        "Materi tidak ditemukan",
        "Tautan mungkin sudah tidak berlaku.",
      ) + '<a class="btn btn-primary" href="#/">Kembali ke dashboard</a>'
    );
  }
  function renderPage() {
    const [main, id] = route.parts;
    switch (main || "") {
      case "":
        return dashboard();
      case "rotation":
        return rotationPage();
      case "stase":
        return id ? stasePage(id) : diseaseList();
      case "disease":
        return diseaseDetail(id);
      case "skills":
        return skillsPage(id);
      case "oncall":
        return oncallPage(id);
      case "drugs":
        return drugsPage(id);
      case "qbank":
        return questionPage();
      case "cases":
        return casesPage(id);
      case "review":
        return reviewPage();
      case "progress":
        return progressPage();
      case "bookmarks":
        return bookmarksPage();
      case "settings":
        return settingsPage();
      case "login":
        return loginPage();
      case "admin":
        return adminPage();
      case "search":
        return searchPage(route.query.get("q") || "");
      default:
        return notFound();
    }
  }
  function render() {
    parseRoute();
    if (timerHandle) clearInterval(timerHandle);
    try {
      document.documentElement.dataset.theme = state.profile.theme;
      if (!state.profile.email) {
        if (route.parts[0] !== "login") {
          location.hash = "#/login";
        }
        root.innerHTML =
          '<main class="auth-page">' + showNotice() + loginPage() + "</main>";
        return;
      }
      if (route.parts[0] === "login") {
        location.hash = "#/";
        return;
      }
      const content = renderPage();
      root.innerHTML =
        '<div class="app-shell ' +
        (state.profile.collapsed ? "sidebar-collapsed" : "") +
        '">' +
        sidebar() +
        '<button class="mobile-backdrop" type="button" data-action="mobile-menu" aria-label="Tutup navigasi" aria-hidden="true" tabindex="-1"></button>' +
        '<div class="main-shell">' +
        header() +
        '<main class="page-content">' +
        showNotice() +
        content +
        '</main><footer class="footer"></footer></div></div>';
      if (route.parts[0] === "qbank" && route.query.get("mode") === "exam") {
        timerHandle = setInterval(() => {
          const el = document.getElementById("quiz-timer");
          if (!el || !quiz) return;
          const remaining = Math.max(
            0,
            Math.ceil((20 * 60 * 1000 - (Date.now() - quiz.started)) / 1000),
          );
          el.textContent = formatTime(remaining);
          if (!remaining) render();
        }, 1000);
      }
    } catch (error) {
      console.error("CoasMate: gagal menampilkan halaman.", error);
      root.innerHTML =
        '<main class="fatal-error"><h1>Halaman tidak dapat ditampilkan</h1><p>Terjadi kesalahan saat memuat fitur ini. Muat ulang halaman; jika berulang, periksa Console browser.</p><a href="#/" class="btn btn-primary">Kembali ke dashboard</a></main>';
    }
  }

  root.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "mobile-menu") {
      const shell = document.querySelector(".app-shell");
      const isOpen = shell?.classList.toggle("mobile-open") || false;
      root.querySelectorAll('[data-action="mobile-menu"]').forEach((button) => {
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute(
          "aria-label",
          isOpen ? "Tutup navigasi" : "Buka navigasi",
        );
      });
      return;
    }
    if (action === "collapse") {
      state.profile.collapsed = !state.profile.collapsed;
      save();
      render();
      return;
    }
    if (action === "theme") {
      state.profile.theme = state.profile.theme === "dark" ? "light" : "dark";
      save();
      render();
      return;
    }
    if (action === "profile-menu") {
      const menu = document.getElementById("account-dropdown");
      const open = menu && menu.hidden;
      if (menu) menu.hidden = !open;
      target.setAttribute("aria-expanded", String(!!open));
      return;
    }
    if (action === "logout") {
      state.profile.email = "";
      state.profile.name = "";
      save();
      go("login");
      return;
    }
    if (action === "set-rotation") {
      state.profile.rotation = target.dataset.id;
      save();
      go("");
      return;
    }
    if (action === "bookmark") {
      const key = target.dataset.key;
      if (state.bookmarks.includes(key))
        state.bookmarks = state.bookmarks.filter((item) => item !== key);
      else state.bookmarks.push(key);
      save();
      render();
      return;
    }
    if (action === "mark-read" || action === "mastered") {
      const id = target.dataset.id;
      const itemName = disease(id)?.name || "Materi";
      const isReadAction = action === "mark-read";
      const isMastered = Boolean(state.mastered[id]);
      const title = isReadAction
        ? "Tandai Sudah Dibaca"
        : isMastered
          ? "Batalkan Status Penguasaan"
          : "Tandai Sudah Dikuasai";
      const message = isReadAction
        ? 'Apakah kamu yakin ingin menandai "' + itemName + '" sudah dibaca?'
        : isMastered
          ? 'Apakah kamu yakin ingin menghapus status penguasaan "' +
            itemName +
            '"?'
          : 'Apakah kamu yakin ingin menandai "' +
            itemName +
            '" sudah dikuasai?';
      const okText = isReadAction
        ? "Sudah dibaca"
        : isMastered
          ? "Batalkan"
          : "Dikuasai";

      showActionModal(title, message, okText, () => {
        if (isReadAction)
          state.read[id] = { at: Date.now(), date: today() };
        else state.mastered[id] = !state.mastered[id];
        save();
        render();
      });
      return;
    }
    if (action === "quiz-answer" && quiz) {
      const questions = quiz.ids
        .map((id) => C.questions.find((item) => item.id === id))
        .filter(Boolean);
      const q = questions[quiz.index];
      if (q && quiz.selected[q.id] === undefined && !quiz.submitted) {
        const picked = Number(target.dataset.index);
        quiz.selected[q.id] = picked;
        state.answers[q.id] = { correct: picked === q.answer, date: today() };
        save();
        render();
      }
      return;
    }
    if (action === "quiz-next" && quiz) {
      quiz.index = Math.min(quiz.index + 1, quiz.ids.length - 1);
      render();
      return;
    }
    if (action === "quiz-prev" && quiz) {
      quiz.index = Math.max(0, quiz.index - 1);
      render();
      return;
    }
    if (action === "quiz-jump" && quiz) {
      quiz.index = Number(target.dataset.index);
      render();
      return;
    }
    if (action === "quiz-flag" && quiz) {
      const q = C.questions.find((item) => item.id === quiz.ids[quiz.index]);
      if (q) quiz.flags[q.id] = !quiz.flags[q.id];
      render();
      return;
    }
    if (action === "quiz-submit" && quiz) {
      if (
        window.confirm(
          "Kumpulkan ujian sekarang? Jawaban tidak dapat diubah setelah dikumpulkan.",
        )
      ) {
        const questions = quiz.ids
          .map((id) => C.questions.find((item) => item.id === id))
          .filter(Boolean);
        submitQuiz(questions);
        render();
      }
      return;
    }
    if (action === "case-answer") {
      const id = route.parts[1],
        item = C.cases.find((entry) => entry.id === id);
      if (!item) return;
      const run = state.caseRuns[id] || {
        stage: 0,
        answers: [],
        completed: false,
      };
      const option =
        item.stages[run.stage].options[Number(target.dataset.index)];
      run.answers[run.stage] = {
        index: Number(target.dataset.index),
        correct: !!option.correct,
      };
      state.caseRuns[id] = run;
      save();
      render();
      return;
    }
    if (action === "case-next") {
      const id = route.parts[1],
        item = C.cases.find((entry) => entry.id === id);
      if (!item) return;
      const run = state.caseRuns[id];
      run.stage++;
      if (run.stage >= item.stages.length) {
        run.completed = true;
        run.score = percent(
          run.answers.filter((entry) => entry.correct).length,
          item.stages.length,
        );
      }
      save();
      render();
      return;
    }
    if (action === "case-restart") {
      delete state.caseRuns[route.parts[1]];
      save();
      render();
      return;
    }
    if (action === "card-show") {
      location.hash =
        "#/review?card=" +
        (route.query.get("card") || C.cards[0].id) +
        "&show=1";
      return;
    }
    if (action === "card-rate") {
      const id = target.dataset.id,
        rating = Number(target.dataset.rating);
      const previous = state.cards[id] || {
        interval: 0,
        ease: 2.5,
        repetitions: 0,
      };
      if (rating === 0) {
        previous.interval = 0;
        previous.repetitions = 0;
        previous.ease = Math.max(1.3, previous.ease - 0.2);
      } else {
        previous.repetitions++;
        previous.interval =
          previous.repetitions === 1
            ? 1
            : previous.repetitions === 2
              ? 3
              : Math.round(previous.interval * previous.ease);
        previous.ease = Math.max(
          1.3,
          previous.ease + (rating === 3 ? 0.15 : rating === 1 ? -0.15 : 0),
        );
      }
      const due = new Date();
      due.setDate(due.getDate() + previous.interval);
      previous.due = due.toISOString().slice(0, 10);
      state.cards[id] = previous;
      save();
      const next = C.cards.find(
        (card) => !state.cards[card.id] || state.cards[card.id].due <= today(),
      );
      location.hash = "#/review" + (next ? "?card=" + next.id : "");
      return;
    }
    if (action === "delete-custom") {
      state.customDiseases = state.customDiseases.filter(
        (item) => item.id !== target.dataset.id,
      );
      save();
      render();
      return;
    }
    if (action === "export") {
      const blob = new Blob([JSON.stringify(state, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "coasmate-backup-" + today() + ".json";
      anchor.click();
      URL.revokeObjectURL(url);
      return;
    }
    if (
      action === "reset" &&
      window.confirm(
        "Hapus semua progress, catatan, dan konten lokal dari browser ini?",
      )
    ) {
      state = emptyState();
      quiz = null;
      save();
      go("");
      render();
    }
  });

  root.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-form]");
    if (!form) return;
    event.preventDefault();
    const data = new FormData(form);
    const kind = form.dataset.form;
    if (kind === "search") {
      go("search?q=" + encodeURIComponent(data.get("q") || ""));
      searchOpen = false;
      return;
    }
    if (kind === "settings") {
      state.profile.name = String(data.get("name") || "").trim();
      state.profile.email = String(data.get("email") || "").trim();
      state.profile.rotation = data.get("rotation");
      state.profile.theme = data.get("theme");
      save();
      render();
      return;
    }
    if (kind === "login") {
      const email = String(data.get("email") || "").trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        notice = "Masukkan alamat email yang valid.";
        render();
        return;
      }
      state.profile.email = email;
      if (!state.profile.name) state.profile.name = email.split("@")[0];
      save();
      notice = "Berhasil masuk di perangkat ini.";
      go("");
      return;
    }
    if (kind === "skill-save") {
      const id = form.dataset.id,
        status = Number(data.get("status"));
      if (status === 5 && !String(data.get("mentor") || "").trim()) {
        notice =
          "Nama/inisial pembimbing diperlukan saat mencatat status dinilai kompeten.";
        render();
        return;
      }
      state.skillProgress[id] = {
        status,
        date: data.get("date"),
        count: Math.max(0, Number(data.get("count")) || 0),
        mentor: String(data.get("mentor") || "").trim(),
        note: String(data.get("note") || "").trim(),
      };
      save();
      notice = "Progress keterampilan tersimpan.";
      render();
      return;
    }
    if (kind === "quiz-start") {
      const list = C.questions.filter(
        (q) =>
          (!data.get("stase") || q.stase === data.get("stase")) &&
          (!data.get("topic") || q.topic === data.get("topic")),
      );
      if (!list.length) {
        notice = "Tidak ada soal untuk filter tersebut.";
        render();
        return;
      }
      const shuffled = list.slice().sort(() => Math.random() - 0.5);
      const ids = shuffled.map((q) => q.id);
      quiz = {
        mode: data.get("mode"),
        ids,
        index: 0,
        selected: {},
        flags: {},
        submitted: false,
        started: Date.now(),
      };
      go("qbank?mode=" + quiz.mode + "&ids=" + ids.join(","));
      return;
    }
    if (
      kind === "disease-filter" ||
      kind === "skill-filter" ||
      kind === "guide-filter"
    ) {
      const prefix =
        kind === "disease-filter"
          ? "stase"
          : kind === "skill-filter"
            ? "skills"
            : "oncall";
      go(prefix + (data.get("stase") ? "?stase=" + data.get("stase") : ""));
      return;
    }
    if (kind === "drug-search") {
      go(
        "drugs" +
          (data.get("q") ? "?q=" + encodeURIComponent(data.get("q")) : ""),
      );
      return;
    }
    if (kind === "dose-calc") {
      const weight = Number(data.get("weight")),
        dose = Number(data.get("dose"));
      const max = Number(data.get("max")) || Infinity,
        concentration = Number(data.get("concentration"));
      if (!(weight > 0 && dose > 0)) {
        notice =
          "Masukkan berat dan dosis terverifikasi yang lebih besar dari nol.";
        render();
        return;
      }
      const total = weight * dose,
        capped = Math.min(total, max);
      const result =
        (total > max
          ? "PERINGATAN: hasil awal melebihi maksimum yang dimasukkan. "
          : "") +
        "Perhitungan = " +
        weight +
        " kg × " +
        dose +
        " mg/kg = " +
        total.toFixed(2) +
        " mg/dosis" +
        (Number.isFinite(max)
          ? "; hasil setelah batas input: " + capped.toFixed(2) + " mg/dosis"
          : "") +
        (concentration > 0
          ? "; volume aritmetika: " +
            (capped / concentration).toFixed(2) +
            " mL"
          : "");
      go("drugs/calc?result=" + encodeURIComponent(result));
      return;
    }
    if (kind === "add-disease") {
      const name = String(data.get("name") || "").trim(),
        raw = String(data.get("content") || "").trim(),
        ref = String(data.get("reference") || "").trim();
      if (!name || !raw || !ref) {
        notice = "Nama, catatan, dan referensi harus diisi.";
        render();
        return;
      }
      const id = "local-" + Date.now();
      state.customDiseases.push({
        id,
        stase: data.get("stase"),
        name,
        summary: String(data.get("summary") || "").trim(),
        sections: {
          definition: raw,
          epidemiology: "",
          risks: "",
          pathophysiology: "",
          features: "",
          history: "",
          exam: "",
          tests: "",
          diagnosis: "",
          management:
            "Tinjau pedoman klinis terbaru dan keputusan dokter pembimbing.",
          complications: "",
          pearls: "",
          refs: [ref],
        },
      });
      save();
      notice = "Materi lokal berhasil ditambahkan.";
      render();
    }
  });

  root.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-note]")) {
      state.notes[target.dataset.note] = target.value;
      save();
    }
  });
  root.addEventListener("input", (event) => {
    if (event.target.id === "global-search") {
      searchResults = search(event.target.value);
      searchOpen = true;
      const popup = document.getElementById("search-results");
      if (popup) {
        popup.innerHTML =
          searchResults
            .map(
              (item) =>
                '<a href="#/' +
                item.path +
                '"><b>' +
                esc(item.name) +
                "</b><small>" +
                esc(item.type) +
                (stase(item.stase)
                  ? " · " + esc(stase(item.stase).short)
                  : "") +
                "</small></a>",
            )
            .join("") || '<p class="empty-note">Tidak ada hasil.</p>';
        popup.hidden = false;
      }
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".global-search")) {
      const popup = document.getElementById("search-results");
      if (popup) popup.hidden = true;
    }
    if (!event.target.closest(".account-menu-wrap")) {
      const menu = document.getElementById("account-dropdown");
      const toggle = document.querySelector('[data-action="profile-menu"]');
      if (menu) menu.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      document.getElementById("global-search")?.focus();
    }
    if (event.key === "Escape")
      document.querySelector(".app-shell")?.classList.remove("mobile-open");
  });
  window.addEventListener("hashchange", render);

  function boot() {
    if (!C || !root) {
      document.body.innerHTML =
        "<main><h1>CoasMate gagal dimuat</h1><p>Modul katalog atau elemen root tidak ditemukan.</p></main>";
      return;
    }
    render();
  }
  boot();
})();
