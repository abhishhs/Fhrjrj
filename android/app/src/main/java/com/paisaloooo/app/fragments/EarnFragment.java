package com.paisaloooo.app.fragments;

import android.os.Bundle;
import android.os.CountDownTimer;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.GridLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.MainActivity;
import com.paisaloooo.app.R;
import com.paisaloooo.app.adapters.TasksAdapter;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.models.AdTask;
import com.paisaloooo.app.models.User;

public class EarnFragment extends Fragment {

    private TextView tvEarnCompletedCount;
    private RecyclerView rvTasks;
    private TasksAdapter adapter;
    private UserManager userManager;
    private CountDownTimer countDownTimer;

    private int runningTaskNum = -1;
    private boolean isTimerFinished = false;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_earn, container, false);

        userManager = UserManager.getInstance(requireContext());

        tvEarnCompletedCount = view.findViewById(R.id.tvEarnCompletedCount);
        rvTasks = view.findViewById(R.id.rvTasks);

        rvTasks.setLayoutManager(new GridLayoutManager(getContext(), 2));

        adapter = new TasksAdapter(userManager.getAdTasks(), userManager.getUser(), (task, position) -> {
            handleTaskAction(task);
        });
        rvTasks.setAdapter(adapter);

        updateHeader();

        return view;
    }

    private void handleTaskAction(AdTask task) {
        User user = userManager.getUser();
        if (user.getClaimedAds().contains(task.getId())) {
            Toast.makeText(getContext(), "Already Claimed!", Toast.LENGTH_SHORT).show();
            return;
        }

        if (runningTaskNum == task.getTaskNumber() && isTimerFinished) {
            // Claim reward!
            userManager.claimAdTask(task.getId(), task.getReward(), task.getTaskNumber());
            runningTaskNum = -1;
            isTimerFinished = false;
            adapter.updateActiveTimer(-1, 0);
            updateHeader();
            if (getActivity() instanceof MainActivity) {
                ((MainActivity) getActivity()).updateBalanceHeader();
            }
            Toast.makeText(getContext(), "🎉 ₹" + task.getReward() + " Added to your Wallet!", Toast.LENGTH_LONG).show();
            return;
        }

        if (runningTaskNum != -1) {
            Toast.makeText(getContext(), "Another task is already in progress!", Toast.LENGTH_SHORT).show();
            return;
        }

        // Start 60 second countdown
        runningTaskNum = task.getTaskNumber();
        isTimerFinished = false;
        Toast.makeText(getContext(), "Watching Ad... Please wait 60 seconds", Toast.LENGTH_SHORT).show();

        if (countDownTimer != null) {
            countDownTimer.cancel();
        }

        countDownTimer = new CountDownTimer(60000, 1000) {
            @Override
            public void onTick(long millisUntilFinished) {
                int seconds = (int) (millisUntilFinished / 1000);
                adapter.updateActiveTimer(runningTaskNum, seconds);
            }

            @Override
            public void onFinish() {
                isTimerFinished = true;
                adapter.updateActiveTimer(runningTaskNum, 0);
                if (getContext() != null) {
                    Toast.makeText(getContext(), "Ad Finished! Tap 'Claim ₹" + task.getReward() + "' to receive your reward!", Toast.LENGTH_LONG).show();
                }
            }
        }.start();
    }

    private void updateHeader() {
        if (userManager != null && tvEarnCompletedCount != null) {
            int claimed = userManager.getUser().getClaimedAds().size();
            tvEarnCompletedCount.setText(claimed + "/8 Tasks Completed");
            adapter.notifyDataSetChanged();
        }
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        if (countDownTimer != null) {
            countDownTimer.cancel();
        }
    }
}
