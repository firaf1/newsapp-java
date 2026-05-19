package com.techpulse;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.techpulse.databinding.ItemBannerBinding;
import java.util.List;

public class BannerAdapter extends RecyclerView.Adapter<BannerAdapter.BannerViewHolder> {

    private List<Article> bannerArticles;

    public BannerAdapter(List<Article> articles) {
        this.bannerArticles = articles;
    }

    @NonNull
    @Override
    public BannerViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        ItemBannerBinding binding = ItemBannerBinding.inflate(LayoutInflater.from(parent.getContext()), parent, false);
        return new BannerViewHolder(binding);
    }

    @Override
    public void onBindViewHolder(@NonNull BannerViewHolder holder, int position) {
        Article article = bannerArticles.get(position);
        holder.binding.bannerTitle.setText(article.title);
        holder.binding.bannerMeta.setText(article.source + " • 6 hours ago");
        holder.binding.bannerCategory.setText(article.category);
        // Image loading logic would go here (e.g. Glide or Picasso)
    }

    @Override
    public int getItemCount() {
        return bannerArticles.size();
    }

    static class BannerViewHolder extends RecyclerView.ViewHolder {
        ItemBannerBinding binding;
        BannerViewHolder(ItemBannerBinding binding) {
            super(binding.getRoot());
            this.binding = binding;
        }
    }
}
