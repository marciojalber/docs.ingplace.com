---
title: Bancos-de-dados
description: Lista de bancos-de-dados
---

## POSTGRES

### Descrição das tabelas

| TABELA         | DESCRIÇÃO                       |
| -------------- | ------------------------------- |
| user           | Usuários                        |
| role           | Perfis de usuário               |
| syskey         | Permissões do sistema           |
| role_syskey    | Permissões associadas a perfis  |
| user_role      | Perfis atribuídos a usuários    |
| gc             | Lista de GCs                    |
| gc_meet_config | Configuração das reuniões de GC |

<!-- | user_invite | Convite para cadastro como usuário do sistema |
| user_log | |
| church_member | | isOwner? active |
| church_depart | |
| church_invite | |
| gc | |
| role(admin, member) | |
| gc_invite | |
| gc_seeker | |
| gc_seek_state | | -->

### Mapa das tabelas de usuário

```mermaid
erDiagram
    user {
        id uuid PK
        name varchar
        sex sex
        email varchar UK
        created_at datetimetz
    }

    syskey {
        id int PK
        desc varchar(255) PK
    }

    role {
        id int PK
        name varchar(50)
        desc varchar(255)
        created_at datetimetz
        active tinyint
    }

    role_syskey {
        role_id int PK, FK
        syskey_id int PK, FK
    }

    user_role {
        user_id uuid PK, FK
        role_id int PK, FK
        expire_data datetimetz
    }

    user ||--o{user_role : "has roles"
    role ||--o{user_role : "assigned to users"

    role ||--o{role_syskey : "has syskeys"
    syskey ||--o{role_syskey : "assigned to roles"
```

```plantuml
@startuml

' Entities
entity user {
    * id : uuid <<PK>>
    --
    name : varchar
    sex : sex
    email : varchar <<UK>>
    created_at : datetimetz
}

entity role {
    * id : int <<PK>>
    --
    name : varchar(50)
    desc : varchar(255)
    created_at : datetimetz
    active : yes_no
}

entity role_syskey {
    * role_id : int <<PK, FK>>
    * syskey_id : int <<PK, FK>>
}

entity user_role {
    * user_id : uuid <<PK, FK>>
    * role_id : int <<PK, FK>>
    --
    expire_data : datetimetz
}

' Relationships
user ||--o{ user_role : has roles
role ||--o{ user_role : assigned to users

role ||--o{ role_syskey : has syskeys
syskey ||--o{ role_syskey : assigned to roles

@enduml
```

### Mapa das tabelas de GC

```mermaid
erDiagram
    gc {
        id int PK
        name varchar(50)
        meet_frequency enum  "weekly, biweekly, monthly"
        created_at datetimetz
    }
```
