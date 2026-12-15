<?php

namespace App;

enum ServiceRequestType: string
{
    case Repair = 'assistencia';
    case Product = 'produto';
    case Other = 'outro';
}
