package com.paisaloooo.app.fragments;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.R;
import com.paisaloooo.app.adapters.LeaderboardAdapter;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.models.LeaderboardUser;

import java.util.ArrayList;
import java.util.List;

public class TopFragment extends Fragment {

    private TextView tvRank1Name, tvRank1Balance, tvRank1Initials;
    private TextView tvRank2Name, tvRank2Balance, tvRank2Initials;
    private TextView tvRank3Name, tvRank3Balance, tvRank3Initials;
    private RecyclerView rvLeaderboard;
    private LeaderboardAdapter adapter;
    private UserManager userManager;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_top, container, false);

        userManager = UserManager.getInstance(requireContext());

        tvRank1Name = view.findViewById(R.id.tvRank1Name);
        tvRank1Balance = view.findViewById(R.id.tvRank1Balance);
        tvRank1Initials = view.findViewById(R.id.tvRank1Initials);

        tvRank2Name = view.findViewById(R.id.tvRank2Name);
        tvRank2Balance = view.findViewById(R.id.tvRank2Balance);
        tvRank2Initials = view.findViewById(R.id.tvRank2Initials);

        tvRank3Name = view.findViewById(R.id.tvRank3Name);
        tvRank3Balance = view.findViewById(R.id.tvRank3Balance);
        tvRank3Initials = view.findViewById(R.id.tvRank3Initials);

        rvLeaderboard = view.findViewById(R.id.rvLeaderboard);
        rvLeaderboard.setLayoutManager(new LinearLayoutManager(getContext()));

        List<LeaderboardUser> fullList = userManager.getLeaderboard();

        if (fullList.size() >= 1) {
            LeaderboardUser u1 = fullList.get(0);
            tvRank1Name.setText(u1.getDisplayName());
            tvRank1Balance.setText(u1.getDisplayBalance());
            tvRank1Initials.setText(u1.getInitials());
        }

        if (fullList.size() >= 2) {
            LeaderboardUser u2 = fullList.get(1);
            tvRank2Name.setText(u2.getDisplayName());
            tvRank2Balance.setText(u2.getDisplayBalance());
            tvRank2Initials.setText(u2.getInitials());
        }

        if (fullList.size() >= 3) {
            LeaderboardUser u3 = fullList.get(2);
            tvRank3Name.setText(u3.getDisplayName());
            tvRank3Balance.setText(u3.getDisplayBalance());
            tvRank3Initials.setText(u3.getInitials());
        }

        List<LeaderboardUser> runnersUp = new ArrayList<>();
        for (int i = 3; i < fullList.size(); i++) {
            runnersUp.add(fullList.get(i));
        }

        adapter = new LeaderboardAdapter(runnersUp);
        rvLeaderboard.setAdapter(adapter);

        return view;
    }
}
