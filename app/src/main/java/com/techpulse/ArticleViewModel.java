package com.techpulse;

import android.app.Application;
import androidx.annotation.NonNull;
import androidx.lifecycle.AndroidViewModel;
import androidx.lifecycle.LiveData;
import java.util.List;

public class ArticleViewModel extends AndroidViewModel {
    private ArticleDao articleDao;
    private LiveData<List<Article>> savedArticles;

    public ArticleViewModel(@NonNull Application application) {
        super(application);
        AppDatabase db = AppDatabase.getInstance(application);
        articleDao = db.articleDao();
        savedArticles = articleDao.getAllSavedArticles();
    }

    public LiveData<List<Article>> getSavedArticles() {
        return savedArticles;
    }
}
