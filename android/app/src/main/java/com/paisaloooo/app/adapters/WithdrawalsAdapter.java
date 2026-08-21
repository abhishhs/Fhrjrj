package com.paisaloooo.app.adapters;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.R;
import com.paisaloooo.app.models.WithdrawalRecord;

import java.util.List;

public class WithdrawalsAdapter extends RecyclerView.Adapter<WithdrawalsAdapter.ViewHolder> {
    private final List<WithdrawalRecord> list;

    public WithdrawalsAdapter(List<WithdrawalRecord> list) {
        this.list = list;
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_live_withdrawal, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        WithdrawalRecord item = list.get(position);
        holder.tvUserName.setText(item.getUserName());
        holder.tvMethodAndTime.setText("via " + item.getPaymentMethod() + " • " + item.getTimeAgo());
        holder.tvAmount.setText("+₹" + item.getAmount());
    }

    @Override
    public int getItemCount() {
        return list.size();
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView tvUserName, tvMethodAndTime, tvAmount;

        public ViewHolder(@NonNull View itemView) {
            super(itemView);
            tvUserName = itemView.findViewById(R.id.tvUserName);
            tvMethodAndTime = itemView.findViewById(R.id.tvMethodAndTime);
            tvAmount = itemView.findViewById(R.id.tvAmount);
        }
    }
}
