if ("serviceWorker" in navigator){
    navigator.serviceWorker.register("/PWA/sw.js").then(()=>{
        console.log("Service worker registrado!")
    });
}