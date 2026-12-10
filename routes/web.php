<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/platform', function () {
    return Inertia::render('platform');
})->name('platform');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', fn() => Inertia::render('dashboard'))->name('dashboard');

    // Module routes - Coming Soon
    Route::get('/workspaces',    fn() => Inertia::render('workspaces/index'))->name('workspaces');
    Route::get('/chat',          fn() => Inertia::render('chat/index'))->name('chat');
    Route::get('/ai-chat',       fn() => Inertia::render('ai-chat/index'))->name('ai-chat');
    Route::get('/meetings',      fn() => Inertia::render('meetings/index'))->name('meetings');
    Route::get('/whiteboard',    fn() => Inertia::render('whiteboard/index'))->name('whiteboard');
    Route::get('/code-editor',   fn() => Inertia::render('code-editor/index'))->name('code-editor');
    Route::get('/dsa-lab',       fn() => Inertia::render('dsa-lab/index'))->name('dsa-lab');
    Route::get('/tasks',         fn() => Inertia::render('tasks/index'))->name('tasks');
    Route::get('/files',         fn() => Inertia::render('files/index'))->name('files');
    Route::get('/calendar',      fn() => Inertia::render('calendar/index'))->name('calendar');
    Route::get('/notifications', fn() => Inertia::render('notifications/index'))->name('notifications');
    Route::get('/help',          fn() => Inertia::render('help/index'))->name('help');
    Route::get('/ui-lab',        fn() => Inertia::render('ui-lab/index'))->name('ui-lab');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
