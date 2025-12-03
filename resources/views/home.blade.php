@extends('layouts.app')

@section('title', 'Methe Resort')

@section('content')
    @include('partials.Hero')
    @include('partials.About')
    @include('partials.Services')
    @include('partials.Villette')
    @include('partials.Testimonies')
    @include('partials.FotoSlider')
@endsection
