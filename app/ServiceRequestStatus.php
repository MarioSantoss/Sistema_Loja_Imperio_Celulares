<?php

namespace App;

enum ServiceRequestStatus: string
{
    case New = 'novo';
    case Contacted = 'em_contato';
    case Completed = 'concluido';
}
