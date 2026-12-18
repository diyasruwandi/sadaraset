<!DOCTYPE html>
<html lang="id">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title inertia>{{ config('app.name', 'SadarAset') }}</title>

        <link rel="icon" type="image/png" href="{{ asset('sadarasetlogo.png') }}?v=1">
        <link rel="shortcut icon" type="image/png" href="{{ asset('sadarasetlogo.png') }}?v=1">
        <link rel="apple-touch-icon" href="{{ asset('sadarasetlogo.png') }}?v=1">
        <link rel="stylesheet" href="">

        @if (file_exists(public_path('build/fonts-manifest.json')))
            @fonts
        @endif

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="min-h-screen bg-gray-50 text-gray-900 antialiased">
        @inertia
    </body>
</html>
