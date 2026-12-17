# GEDOPLAN Routing mit Angular

* Angular 22
* Router
* NgRx Signal Store

Tech-Demo zu den Möglichkeiten des Angular Routers:

* **Lazy Loading** von Feature-Routen über `loadChildren`
* **Route-Parameter als Component-Inputs** (`withComponentInputBinding`)
* **Resolver** zum Vorladen von Daten vor dem Routing
* **Funktionale Guards** mit Rollenprüfung (`hasRole`) und Redirect per `UrlTree`
* **Route-Level Provider**: ein Signal Store pro Feature-Route, aufgeräumt über `withAutoCleanupInjectors`
* **Seitentitel** über die `title`-Eigenschaft der Route und den `Title`-Service
* **Wildcard-Route** (`**`) für eine 404-Seite

## Starten

```bash
npm install
npm start
```

Danach ist die Anwendung unter http://localhost:4200 erreichbar.

Blog: https://gedoplan.de/javablog/

(by) GEDOPLAN, Dominik Mathmann
