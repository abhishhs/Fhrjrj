package com.paisaloooo.app.adapters;

import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.R;
import com.paisaloooo.app.models.AdTask;
import com.paisaloooo.app.models.User;

import java.util.List;

public class TasksAdapter extends RecyclerView.Adapter<TasksAdapter.ViewHolder> {

    public interface OnTaskClickListener {
        void onTaskClick(AdTask task, int position);
    }

    private final List<AdTask> taskList;
    private final User user;
    private final OnTaskClickListener listener;
    private int activeTaskNumber = -1;
    private int remainingSeconds = 0;

    public TasksAdapter(List<AdTask> taskList, User user, OnTaskClickListener listener) {
        this.taskList = taskList;
        this.user = user;
        this.listener = listener;
    }

    public void updateActiveTimer(int taskNumber, int seconds) {
        this.activeTaskNumber = taskNumber;
        this.remainingSeconds = seconds;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_task, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        AdTask task = taskList.get(position);
        Context context = holder.itemView.getContext();

        holder.tvTaskBadge.setText("TASK #" + task.getTaskNumber());
        holder.tvTaskTitle.setText(task.getTitle());
        holder.tvTaskReward.setText("Reward: ₹" + task.getReward());

        boolean isClaimed = user.getClaimedAds().contains(task.getId());
        boolean isUnlocked = task.getTaskNumber() <= user.getTasksUnlocked();

        if (isClaimed) {
            holder.ivTaskStatusIcon.setImageResource(R.drawable.ic_check);
            holder.ivTaskStatusIcon.setImageTintList(ColorStateList.valueOf(ContextCompat.getColor(context, R.color.success)));
            holder.btnTaskAction.setEnabled(false);
            holder.btnTaskAction.setText("Claimed ✓");
            holder.btnTaskAction.setBackgroundResource(R.drawable.btn_outline);
            holder.btnTaskAction.setTextColor(ContextCompat.getColor(context, R.color.text_secondary));
        } else if (isUnlocked) {
            if (activeTaskNumber == task.getTaskNumber() && remainingSeconds > 0) {
                holder.ivTaskStatusIcon.setImageResource(R.drawable.ic_play);
                holder.ivTaskStatusIcon.setImageTintList(ColorStateList.valueOf(ContextCompat.getColor(context, R.color.warning)));
                holder.btnTaskAction.setEnabled(false);
                holder.btnTaskAction.setText("Watching (" + remainingSeconds + "s)");
                holder.btnTaskAction.setBackgroundResource(R.drawable.btn_outline);
                holder.btnTaskAction.setTextColor(ContextCompat.getColor(context, R.color.warning));
            } else if (activeTaskNumber == task.getTaskNumber() && remainingSeconds == 0) {
                holder.ivTaskStatusIcon.setImageResource(R.drawable.ic_check);
                holder.ivTaskStatusIcon.setImageTintList(ColorStateList.valueOf(ContextCompat.getColor(context, R.color.success)));
                holder.btnTaskAction.setEnabled(true);
                holder.btnTaskAction.setText("Claim ₹" + task.getReward());
                holder.btnTaskAction.setBackgroundResource(R.drawable.btn_gradient);
                holder.btnTaskAction.setTextColor(Color.WHITE);
                holder.btnTaskAction.setOnClickListener(v -> listener.onTaskClick(task, position));
            } else {
                holder.ivTaskStatusIcon.setImageResource(R.drawable.ic_play);
                holder.ivTaskStatusIcon.setImageTintList(ColorStateList.valueOf(ContextCompat.getColor(context, R.color.accent)));
                holder.btnTaskAction.setEnabled(true);
                holder.btnTaskAction.setText("Watch (60s)");
                holder.btnTaskAction.setBackgroundResource(R.drawable.btn_gradient);
                holder.btnTaskAction.setTextColor(Color.WHITE);
                holder.btnTaskAction.setOnClickListener(v -> listener.onTaskClick(task, position));
            }
        } else {
            holder.ivTaskStatusIcon.setImageResource(R.drawable.ic_lock);
            holder.ivTaskStatusIcon.setImageTintList(ColorStateList.valueOf(ContextCompat.getColor(context, R.color.text_muted)));
            holder.btnTaskAction.setEnabled(false);
            holder.btnTaskAction.setText("Locked 🔒");
            holder.btnTaskAction.setBackgroundResource(R.drawable.btn_outline);
            holder.btnTaskAction.setTextColor(ContextCompat.getColor(context, R.color.text_muted));
        }
    }

    @Override
    public int getItemCount() {
        return taskList.size();
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView tvTaskBadge, tvTaskTitle, tvTaskReward;
        ImageView ivTaskStatusIcon;
        Button btnTaskAction;

        public ViewHolder(@NonNull View itemView) {
            super(itemView);
            tvTaskBadge = itemView.findViewById(R.id.tvTaskBadge);
            tvTaskTitle = itemView.findViewById(R.id.tvTaskTitle);
            tvTaskReward = itemView.findViewById(R.id.tvTaskReward);
            ivTaskStatusIcon = itemView.findViewById(R.id.ivTaskStatusIcon);
            btnTaskAction = itemView.findViewById(R.id.btnTaskAction);
        }
    }
}
