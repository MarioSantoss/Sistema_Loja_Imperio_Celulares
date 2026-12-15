<?php

namespace App\Policies;

use App\Models\RepairOrder;
use App\Models\User;

class RepairOrderPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, RepairOrder $repairOrder): bool
    {
        return $user->hasStoreAccess() || $repairOrder->user_id === $user->id;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, RepairOrder $repairOrder): bool
    {
        return $user->hasStoreAccess() || $repairOrder->user_id === $user->id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, RepairOrder $repairOrder): bool
    {
        return $user->hasStoreAccess();
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, RepairOrder $repairOrder): bool
    {
        return $user->hasStoreAccess();
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, RepairOrder $repairOrder): bool
    {
        return false;
    }
}
