<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'username',
        'email',
        'password',
        'pekerjaan',
        'role',
        'theme_preference',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [];

    public function favorites()
    {
        return $this->hasMany(UserFavorite::class);
    }

    public function categories()
    {
        return $this->hasMany(UserCategory::class);
    }

    public function customLinks()
    {
        return $this->hasMany(UserCustomLink::class);
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }
}
