<?php

declare(strict_types=1);

namespace App\Providers;

use App\Models\Account;
use App\Models\Changelog;
use App\Models\Workspace;
use App\Models\WorkspaceSetting;
use Illuminate\Support\ServiceProvider;
use Spatie\PrefixedIds\PrefixedIds;

final class PrefixedIdsServiceProvider extends ServiceProvider
{
    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        PrefixedIds::registerModels([
            'acct_' => Account::class,
            'chg_' => Changelog::class,
            'ws_' => Workspace::class,
            'wss_' => WorkspaceSetting::class,
        ]);
    }
}
