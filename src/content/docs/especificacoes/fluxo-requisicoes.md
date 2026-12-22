---
title: Fluxo das requisições
description: Fluxo das requisições passo-a-passo
---

```mermaid
flowchart TD
    User[User Device] --> Method{Access Method}

    Method      --> |Browser| ReactWeb[React Web]
    Method      --> |Android / iOS App| ReactMob[React Native]

    ReactWeb    --> API[Go API]
    ReactMob    --> API

    API         --> Redis[(Redis)]
    API         --> PG[(PostgreSQL)]
    API         --> Mongo[(MongoDB)]

    PG          --> Redis
    Mongo       --> Redis
```
