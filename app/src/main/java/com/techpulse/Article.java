package com.techpulse;

import androidx.room.Entity;
import androidx.room.PrimaryKey;

@Entity(tableName = "articles")
public class Article {
    @PrimaryKey(autoGenerate = true)
    public int id;
    
    public String title;
    public String summary;
    public String content;
    public String category;
    public String source;
    public long savedAt;

    public Article(String title, String summary, String content, String category, String source) {
        this.title = title;
        this.summary = summary;
        this.content = content;
        this.category = category;
        this.source = source;
        this.savedAt = System.currentTimeMillis();
    }
}
