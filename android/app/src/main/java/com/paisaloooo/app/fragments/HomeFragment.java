package com.paisaloooo.app.fragments;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.MainActivity;
import com.paisaloooo.app.R;
import com.paisaloooo.app.adapters.WithdrawalsAdapter;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.models.User;

public class HomeFragment extends Fragment {

    private TextView tvHomeBalance, tvTotalEarned;
    private Button btnQuickEarn, btnQuickInvite, btnQuickWithdraw, btnTelegramClaim;
    private RecyclerView rvLiveWithdrawals;
    private WithdrawalsAdapter adapter;
    private UserManager userManager;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_home, container, false);

        userManager = UserManager.getInstance(requireContext());

        tvHomeBalance = view.findViewById(R.id.tvHomeBalance);
        tvTotalEarned = view.findViewById(R.id.tvTotalEarned);
        btnQuickEarn = view.findViewById(R.id.btnQuickEarn);
        btnQuickInvite = view.findViewById(R.id.btnQuickInvite);
        btnQuickWithdraw = view.findViewById(R.id.btnQuickWithdraw);
        btnTelegramClaim = view.findViewById(R.id.btnTelegramClaim);
        rvLiveWithdrawals = view.findViewById(R.id.rvLiveWithdrawals);

        rvLiveWithdrawals.setLayoutManager(new LinearLayoutManager(getContext()));
        adapter = new WithdrawalsAdapter(userManager.getLiveWithdrawals());
        rvLiveWithdrawals.setAdapter(adapter);

        updateUI();

        btnQuickEarn.setOnClickListener(v -> {
            if (getActivity() instanceof MainActivity) {
                ((MainActivity) getActivity()).navigateToTab(R.id.nav_earn);
            }
        });

        btnQuickInvite.setOnClickListener(v -> {
            if (getActivity() instanceof MainActivity) {
                ((MainActivity) getActivity()).navigateToTab(R.id.nav_invite);
            }
        });

        btnQuickWithdraw.setOnClickListener(v -> {
            if (getActivity() instanceof MainActivity) {
                ((MainActivity) getActivity()).navigateToTab(R.id.nav_withdraw);
            }
        });

        btnTelegramClaim.setOnClickListener(v -> {
            User user = userManager.getUser();
            if (user.isTelegramJoined()) {
                Toast.makeText(getContext(), "You have already claimed ₹1,000 Telegram Bonus!", Toast.LENGTH_SHORT).show();
            } else {
                try {
                    Intent telegramIntent = new Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/paisaloooo_official"));
                    startActivity(telegramIntent);
                } catch (Exception ignored) {
                }

                userManager.claimTelegramBonus();
                updateUI();
                if (getActivity() instanceof MainActivity) {
                    ((MainActivity) getActivity()).updateBalanceHeader();
                }
                Toast.makeText(getContext(), "🎉 ₹1,000 Telegram Bonus Added to your Wallet!", Toast.LENGTH_LONG).show();
            }
        });

        return view;
    }

    public void updateUI() {
        if (userManager != null && tvHomeBalance != null) {
            User user = userManager.getUser();
            tvHomeBalance.setText("₹" + String.format("%,d", user.getBalance()));
            tvTotalEarned.setText("Total Earned: ₹" + String.format("%,d", user.getTotalEarned()));

            if (user.isTelegramJoined()) {
                btnTelegramClaim.setText("Telegram Bonus Claimed (+₹1,000) ✓");
                btnTelegramClaim.setEnabled(false);
                btnTelegramClaim.setBackgroundResource(R.drawable.btn_outline);
            }
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        updateUI();
    }
}
