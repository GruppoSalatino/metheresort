<?php

namespace App\Traits;

use Illuminate\Support\Facades\DB;

trait SequentialId
{
    /**
     * Boot the trait
     */
    protected static function bootSequentialId()
    {
        static::deleted(function ($model) {
            // Solo se l'ID non è l'ultimo
            $maxId = DB::table($model->getTable())->max('id');
            $deletedId = $model->id;
            
            if ($deletedId < $maxId) {
                // Riordina gli ID
                self::reorderIds($model->getTable(), $deletedId, $maxId);
            }
        });
    }

    /**
     * Riordina gli ID dopo un'eliminazione
     */
    protected static function reorderIds($table, $deletedId, $maxId)
    {
        // Disabilita temporaneamente i vincoli (per sicurezza)
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        
        // Riduci di 1 tutti gli ID maggiori di quello eliminato
        DB::table($table)
            ->where('id', '>', $deletedId)
            ->update(['id' => DB::raw('id - 1')]);
        
        // Reimposta l'auto increment
        $newMaxId = $maxId - 1;
        DB::statement("ALTER TABLE {$table} AUTO_INCREMENT = {$newMaxId}");
        
        // Riabilita i vincoli
        DB::statement('SET FOREIGN_KEY_CHECKS=1');
    }
}