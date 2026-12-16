<?php

namespace App\Policies;

use App\Models\RencanaFinansial;
use App\Models\User;

class RencanaFinansialPolicy
{
    /**
     * Determine whether the user can view or print the blueprint.
     */
    public function view(User $user, RencanaFinansial $rencanaFinansial): bool
    {
        return $user->id === $rencanaFinansial->user_id;
    }

    /**
     * Determine whether the user can update or sign the blueprint contract.
     */
    public function update(User $user, RencanaFinansial $rencanaFinansial): bool
    {
        return $user->id === $rencanaFinansial->user_id;
    }

    /**
     * Determine whether the user can delete the blueprint.
     */
    public function delete(User $user, RencanaFinansial $rencanaFinansial): bool
    {
        return $user->id === $rencanaFinansial->user_id;
    }
}
