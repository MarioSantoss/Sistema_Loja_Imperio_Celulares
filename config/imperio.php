<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Proprietário inicial
    |--------------------------------------------------------------------------
    |
    | Dados lidos pelo seeder (php artisan db:seed) para criar o primeiro
    | proprietário. Ficam em config para continuar funcionando com o cache
    | de configuração ativo em produção.
    |
    */

    'owner' => [
        'name' => env('SEED_OWNER_NAME', 'Proprietário'),
        'email' => env('SEED_OWNER_EMAIL'),
        'password' => env('SEED_OWNER_PASSWORD'),
    ],

];
