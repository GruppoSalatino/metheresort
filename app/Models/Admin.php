<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class Admin extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;
    
    protected $guard = 'admin';
    
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_active',
        'is_super_admin',
        'last_login_at',
        'last_logout_at', // AGGIUNGI
        'remember_token',
    ];
    
    protected $hidden = [
        'password',
        'remember_token',
    ];
    
    protected $casts = [
        'is_active' => 'boolean',
        'is_super_admin' => 'boolean',
        'last_login_at' => 'datetime',
        'last_logout_at' => 'datetime', // AGGIUNGI
    ];
    
    // AGGIUNGI: Helper per verificare se è loggato attualmente
    public function isCurrentlyLoggedIn()
    {
        // Un admin è considerato "attualmente loggato" se:
        // 1. Ha fatto login (last_login_at) più recentemente del logout (last_logout_at)
        // 2. OPPURE non ha mai fatto logout (last_logout_at è null)
        if (!$this->last_login_at) {
            return false;
        }
        
        if (!$this->last_logout_at) {
            return true; // Mai fatto logout = ancora loggato
        }
        
        return $this->last_login_at > $this->last_logout_at;
    }
}