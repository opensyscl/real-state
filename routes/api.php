<?php

declare(strict_types=1);

use App\Http\Controllers\API\Auth\AuthenticatedSessionController;
use App\Http\Controllers\API\Auth\PasswordResetLinkController;
use App\Http\Controllers\API\Auth\RegisteredUserController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use Spatie\Health\Http\Controllers\HealthCheckResultsController;

Route::get('/docs', fn () => view('scribe.index'))->name('scribe');

Route::get('/docs.postman', fn () => response()->file(public_path('docs/collection.json'), ['Content-Type' => 'application/json']))->name('scribe.postman');

Route::get('/docs.openapi', fn () => response()->file(public_path('docs/openapi.yaml'), ['Content-Type' => 'text/yaml']))->name('scribe.openapi');

Route::prefix('auth')->group(function () {
    Route::post('login', [AuthenticatedSessionController::class, 'store'])
        ->middleware([
            'guest:'.config('fortify.guard'),
            'throttle:login',
        ])
        ->name('api.auth.login');

    if (Features::enabled(Features::resetPasswords())) {
        Route::post('forgot-password',
            [PasswordResetLinkController::class, 'store'])
            ->middleware([
                'guest:'.config('fortify.guard'),
                'throttle:forgot-password',
            ])
            ->name('api.auth.forgot-password');
    }

    if (Features::enabled(Features::registration())) {
        Route::post('register', [RegisteredUserController::class, 'store'])
            ->middleware([
                'guest:'.config('fortify.guard'),
                'throttle:register',
            ])
            ->name('api.auth.register');
    }

    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])
        ->middleware([
            'auth:sanctum',
            'throttle:logout',
        ])
        ->name('api.auth.logout');
});

Route::get('health', HealthCheckResultsController::class);
