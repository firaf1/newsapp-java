package com.techpulse;

import android.content.Intent;
import android.os.Bundle;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.techpulse.databinding.ActivityDetailBinding;

public class DetailActivity extends AppCompatActivity {

    private ActivityDetailBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityDetailBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        Intent intent = getIntent();
        String title = intent.getStringExtra("title");
        String content = intent.getStringExtra("content");
        String category = intent.getStringExtra("category");
        String source = intent.getStringExtra("source");

        binding.detailTitle.setText(title);
        binding.detailContent.setText(content != null ? content : "No content available.");
        binding.detailCategoryBadge.setText(category);
        binding.detailSource.setText(source);
        binding.detailTime.setText("• Feb 27, 2026");
        
        if (source != null && !source.isEmpty()) {
            binding.authorInitialText.setText(source.substring(0, 1).toUpperCase());
        }

        binding.btnBack.setOnClickListener(v -> finish());
        
        binding.btnDetailSave.setOnClickListener(v -> {
            Toast.makeText(this, "Article saved for later!", Toast.LENGTH_SHORT).show();
        });

        binding.btnDetailShare.setOnClickListener(v -> {
            Intent shareIntent = new Intent(Intent.ACTION_SEND);
            shareIntent.setType("text/plain");
            shareIntent.putExtra(Intent.EXTRA_TITLE, title);
            shareIntent.putExtra(Intent.EXTRA_TEXT, title + "\n\n" + source);
            startActivity(Intent.createChooser(shareIntent, "Share Insight"));
        });
    }
}
