package com.techpulse;

import androidx.lifecycle.LiveData;
import androidx.room.Dao;
import androidx.room.Delete;
import androidx.room.Insert;
import androidx.room.OnConflictStrategy;
import androidx.room.Query;

import java.util.List;

@Dao
public interface ArticleDao {
    @Query("SELECT * FROM articles ORDER BY savedAt DESC")
    LiveData<List<Article>> getAllSavedArticles();

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void saveArticle(Article article);

    @Delete
    void unsaveArticle(Article article);

    @Query("SELECT EXISTS(SELECT * FROM articles WHERE title = :title)")
    boolean isSaved(String title);
}
