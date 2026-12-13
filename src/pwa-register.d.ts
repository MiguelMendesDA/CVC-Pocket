declare module 'virtual:pwa-register' {
 type RegisterOptions={
  immediate?:boolean;
  onNeedRefresh?:()=>void;
  onOfflineReady?:()=>void;
  onRegisteredSW?:(swUrl:string,registration?:ServiceWorkerRegistration)=>void;
  onRegisterError?:(error:Error)=>void;
 };
 export function registerSW(options?:RegisterOptions):((reloadPage?:boolean)=>Promise<void>);
}
