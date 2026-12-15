<?php

namespace App;

enum CashTransactionType: string
{
    case Entry = 'entrada';
    case Exit = 'saida';
}
