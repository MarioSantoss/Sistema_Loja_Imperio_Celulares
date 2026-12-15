<?php

namespace App;

enum PaymentMethod: string
{
    case Cash = 'dinheiro';
    case Pix = 'pix';
    case Card = 'cartao';
}
