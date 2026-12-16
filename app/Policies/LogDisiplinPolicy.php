<?php

namespace App\Policies;

use App\Models\LogDisiplin;
use App\Models\User;

class LogDisiplinPolicy
{
    /**
     * Determine whether the user can delete the discipline log.
     */
    public function delete(User $user, LogDisiplin $logDisiplin): bool
    {
        return $user->id === $logDisiplin->user_id;
    }
}
