<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserCategory extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = ['user_id', 'name'];

    protected $casts = [
        'created_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function favorites()
    {
        return $this->hasMany(UserFavorite::class, 'category_id');
    }

    public function customLinks()
    {
        return $this->hasMany(UserCustomLink::class, 'category_id');
    }
}
