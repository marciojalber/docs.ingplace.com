---
title: Bancos-de-dados
description: Lista de bancos-de-dados
---

## POSTGRES

<br />

### Tabelas de usuário - descrição

| TABELA      | DESCRIÇÃO                      |
| ----------- | ------------------------------ |
| user        | Usuários                       |
| role        | Perfis de usuário              |
| syskey      | Permissões do sistema          |
| role_syskey | Permissões associadas a perfis |
| user_role   | Perfis atribuídos a usuários   |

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

### Tabelas de usuário - mapa relacional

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

<br />
<hr />

### Tabelas de GC - descrição

| TABELA         | DESCRIÇÃO                |
| -------------- | ------------------------ |
| gc             | Lista de GCs             |
| gc_member      | Membros de um GC         |
| gc_meeting     | Reuniões realizadas      |
| gc_meet_person | Membros que compareceram |

### Tabelas de GC - mapa relacional

```mermaid
erDiagram
    user {
        id int PK
    }

    gc {
        id int PK
        name varchar(50)
        meet_frequency enum  "weekly, biweekly, monthly"
        meet_weekday enum  "0, 1, 2, 3, 4, 5, 6"
        meet_time time
        created_at datetimetz
    }

    gc_member {
        id int PK
        user_id uuid FK
        isLeader tinyint
    }

    gc_meeting {
        id int PK
        gc_id int FK
        meeting_date date
        meeting_time time
        address varchar(255)
    }

    gc_meet_person {
        id int PK
        gc_id int FK
        gc_meeting_id int FK
        user_id uuid FK
    }

    user ||--o{gc_member : "assigned gc"
    gc ||--o{gc_member : "has member"

    gc ||--o{gc_meeting : "has gc_meeting"

    gc_meeting ||--o{gc_meet_person : "has person"
    user ||--o{gc_meet_person : "assigned to gc_meeting"
```
