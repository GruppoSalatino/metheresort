<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Auth\Notifications\ResetPassword as ResetPasswordNotification;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'is_admin',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_admin' => 'boolean',
        ];
    }

    /**
     * Send the password reset notification.
     * Solo per admin - usiamo la route admin.password.reset
     */
    public function sendPasswordResetNotification($token)
    {
        // Se non è admin, non inviare email di reset
        if (!$this->is_admin) {
            return;
        }
        
        $resetUrl = url(route('admin.password.reset', [
            'token' => $token,
            'email' => $this->email
        ], false));
        
        // Usa una notifica personalizzata o sovrascrivi quella di default
        $this->notify(new class($resetUrl) extends ResetPasswordNotification {
            protected $resetUrl;
            
            public function __construct($resetUrl)
            {
                $this->resetUrl = $resetUrl;
            }
            
            protected function resetUrl($notifiable)
            {
                return $this->resetUrl;
            }
        });
    }
}