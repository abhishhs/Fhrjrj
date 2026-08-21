package com.paisaloooo.app.adapters;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.R;
import com.paisaloooo.app.models.LeaderboardUser;

import java.util.List;

public class LeaderboardAdapter extends RecyclerView.Adapter<LeaderboardAdapter.ViewHolder> {
    private final List<LeaderboardUser> list;

    public LeaderboardAdapter(List<LeaderboardUser> list) {
        this.list = list;
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_leaderboard, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        LeaderboardUser item = list.get(position);
        holder.tvRank.setText("#" + item.getRank());
        holder.tvInitials.setText(item.getInitials());
        holder.tvLeaderboardName.setText(item.getDisplayName());
        holder.tvLeaderboardSub.setText(item.getReferralCount() + " referrals • " + item.getWithdrawnCount() + " withdrawals");
        holder.tvLeaderboardBalance.setText(item.getDisplayBalance());
    }

    @Override
    public int getItemCount() {
        return list.size();
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView tvRank, tvInitials, tvLeaderboardName, tvLeaderboardSub, tvLeaderboardBalance;

        public ViewHolder(@NonNull View itemView) {
            super(itemView);
            tvRank = itemView.findViewById(R.id.tvRank);
            tvInitials = itemView.findViewById(R.id.tvInitials);
            tvLeaderboardName = itemView.findViewById(R.id.tvLeaderboardName);
            tvLeaderboardSub = itemView.findViewById(R.id.tvLeaderboardSub);
            tvLeaderboardBalance = itemView.findViewById(R.id.tvLeaderboardBalance);
        }
    }
}
