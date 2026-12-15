<?php

namespace App;

enum RepairOrderStatus: string
{
    case Waiting = 'aguardando';
    case InProgress = 'em_andamento';
    case Ready = 'pronto';
    case Delivered = 'entregue';
    case Cancelled = 'cancelado';
}
