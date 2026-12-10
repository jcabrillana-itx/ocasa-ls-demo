/*
 * Configuración de Genesys Cloud para la demo.
 * Completar con los datos del Messenger Deployment de la org demo de Interaxa:
 *   Admin > Message > Messenger Deployments > (deployment) > Deploy snippet
 *
 * region: una de las claves de REGIONS (abajo). Debe coincidir con la org.
 * deploymentId: el UUID del deployment.
 *
 * Mientras deploymentId esté vacío, el sitio funciona igual pero sin Messenger
 * (aparece un aviso en la consola y un banner en la esquina).
 */
window.GENESYS_DEMO_CONFIG = {
  region: "use1",          // use1 = US East (Virginia) – mypurecloud.com
  deploymentId: "066eb173-b081-4090-a441-8047c3614481"
};

/* environment + dominio por región (según el snippet que genera Genesys Cloud) */
window.GENESYS_REGIONS = {
  use1: { environment: "prod",      domain: "mypurecloud.com" },
  usw2: { environment: "prod-usw2", domain: "usw2.pure.cloud" },
  cac1: { environment: "prod-cac1", domain: "cac1.pure.cloud" },
  sae1: { environment: "prod-sae1", domain: "sae1.pure.cloud" },
  euw1: { environment: "prod-euw1", domain: "mypurecloud.ie" },
  euw2: { environment: "prod-euw2", domain: "euw2.pure.cloud" },
  euc1: { environment: "prod-euc1", domain: "mypurecloud.de" },
  apne1:{ environment: "prod-apne1",domain: "mypurecloud.jp" },
  aps1: { environment: "prod-aps1", domain: "aps1.pure.cloud" },
  apse2:{ environment: "prod-apse2",domain: "mypurecloud.com.au" }
};
