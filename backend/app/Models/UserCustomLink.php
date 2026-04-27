<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserCustomLink extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'category_id', 'name', 'url'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(UserCategory::class, 'category_id');
    }
}
