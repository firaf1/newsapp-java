package com.techpulse;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import com.techpulse.databinding.ActivityMainBinding;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends AppCompatActivity implements ArticleAdapter.OnArticleClickListener {

    private ActivityMainBinding binding;
    private ArticleAdapter adapter;
    private AppDatabase db;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    
    private List<Article> mockFeed = new ArrayList<>();
    private boolean isShowingSaved = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        db = AppDatabase.getInstance(this);
        setupRecyclerView();
        setupBottomNav();
        
        loadMockData();
        showFeed();
    }

    private void setupRecyclerView() {
        adapter = new ArticleAdapter(this);
        binding.recyclerView.setLayoutManager(new LinearLayoutManager(this));
        binding.recyclerView.setAdapter(adapter);

        // Setup Banner Slider
        BannerAdapter bannerAdapter = new BannerAdapter(mockFeed.subList(0, 3));
        binding.breakingNewsViewPager.setAdapter(bannerAdapter);
    }

    private void setupBottomNav() {
        binding.bottomNavigation.setOnItemSelectedListener(item -> {
            int id = item.getItemId();
            if (id == R.id.nav_feed) {
                isShowingSaved = false;
                showFeed();
                return true;
            } else if (id == R.id.nav_saved) {
                isShowingSaved = true;
                showSaved();
                return true;
            }
            return false;
        });
    }

    private void loadMockData() {
        mockFeed.add(new Article("The Future of Quantum Computing", 
            "Researchers have made a breakthrough in error correction, bringing us closer to practical quantum computers.", 
            "Quantum computing represents a paradigm shift in how we process information. A recent breakthrough in topological qubits and surface codes has significantly reduced the error rates in superconducting circuits. This development means we are moving beyond the 'noisy intermediate-scale quantum' (NISQ) era into a future of fault-tolerant systems. Experts believe this will revolutionize drug discovery, materials science, and encryption standards within the next decade.", "News", "ScienceDaily"));
        
        mockFeed.add(new Article("5 Essential Pro-Tips for Android Developers", 
            "Improve your app performance and developer productivity with these battle-tested tips.", 
            "1. Master ViewBinding to eliminate findViewById boilerplate safely.\n2. Use the Android Studio Profiler to identify memory leaks in real-time.\n3. Implement Coroutines for asynchronous work to keep your UI thread responsive.\n4. Leverage Room for database operations to get compile-time SQL verification.\n5. Optimize your resources with vector drawables to reduce APK size.", "Tip", "DevCommunity"));
            
        mockFeed.add(new Article("Apple's Next-Gen Silicon: What to Expect", 
            "Anticipation builds as leaks suggest massive GPU improvements in the upcoming chipsets.", 
            "The upcoming Apple M3 and M4 series chips are rumored to utilize a 3nm process node, allowing for higher transistor density and significantly better power efficiency. Early benchmarks suggest a 20% increase in CPU performance and a staggering 40% jump in ray-tracing capabilities for gaming and professional rendering workflows. The focus is squarely on neural engine throughput to power local generative AI features directly on-device.", "News", "TechPulse"));
            
        mockFeed.add(new Article("Mastering Regex in 5 Minutes", 
            "Regex doesn't have to be hard. Learn the patterns that solve 90% of your problems.", 
            "Regular expressions are powerful tools for string manipulation. Start with anchors (^ and $) to define boundaries. Use character classes like \\d for digits and \\w for word characters. The quantifiers * (zero or more) and + (one or more) are your best friends. Mastering grouping ( ) allowing you to extract specific data from complex log files or user inputs instantly.", "Tip", "CodeMaster"));

        mockFeed.add(new Article("Cybersecurity Trends for 2026", 
            "As AI-driven attacks increase, zero-trust architectures become the gold standard for enterprise security.", 
            "In 2026, the perimeter is officially dead. Organizations are shifting to a zero-trust model where every request, regardless of origin, must be verified. AI is being used on both sides of the fence—attackers use it to craft flawless spear-phishing emails, while defenders use behavioral analysis to spot anomalies before data exfiltration occurs. Multi-factor authentication is becoming more seamless with biometric integration.", "News", "SecurityWatch"));

        mockFeed.add(new Article("Why Rust is Taking Over System Dev", 
            "Memory safety without a garbage collector. We explore why major tech giants are rewriting critical infrastructure in Rust.", 
            "Rust offers the performance of C++ with guaranteed memory safety through its unique ownership system. By catching null pointers and data races at compile-time, it prevents entire classes of bugs that have plagued systems programming for decades. Projects like the Linux Kernel and the Android OS are increasingly incorporating Rust code to harden their security posture without sacrificing raw speed.", "Tip", "SystemCore"));
    }

    private void showFeed() {
        adapter.setArticles(mockFeed);
    }

    private void showSaved() {
        db.articleDao().getAllSavedArticles().observe(this, savedArticles -> {
            if (isShowingSaved) {
                adapter.setArticles(savedArticles);
            }
        });
    }

    @Override
    public void onSaveClick(Article article) {
        executor.execute(() -> {
            if (db.articleDao().isSaved(article.title)) {
                runOnUiThread(() -> Toast.makeText(this, "Title already exists in saved list", Toast.LENGTH_SHORT).show());
            } else {
                db.articleDao().saveArticle(article);
                runOnUiThread(() -> Toast.makeText(this, "Article Saved!", Toast.LENGTH_SHORT).show());
            }
        });
    }

    @Override
    public void onItemClick(Article article) {
        Intent intent = new Intent(this, DetailActivity.class);
        intent.putExtra("title", article.title);
        intent.putExtra("content", article.content);
        intent.putExtra("category", article.category);
        intent.putExtra("source", article.source);
        startActivity(intent);
    }
}
