package com.paisaloooo.app.fragments;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import com.paisaloooo.app.R;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.models.User;

public class InviteFragment extends Fragment {

    private TextView tvTotalReferredCount, tvTotalReferralEarned;
    private EditText etInviteLink;
    private Button btnCopyInviteLink, btnShareWhatsApp, btnShareTelegram, btnNativeShare;
    private UserManager userManager;

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_invite, container, false);

        userManager = UserManager.getInstance(requireContext());

        tvTotalReferredCount = view.findViewById(R.id.tvTotalReferredCount);
        tvTotalReferralEarned = view.findViewById(R.id.tvTotalReferralEarned);
        etInviteLink = view.findViewById(R.id.etInviteLink);
        btnCopyInviteLink = view.findViewById(R.id.btnCopyInviteLink);
        btnShareWhatsApp = view.findViewById(R.id.btnShareWhatsApp);
        btnShareTelegram = view.findViewById(R.id.btnShareTelegram);
        btnNativeShare = view.findViewById(R.id.btnNativeShare);

        updateUI();

        btnCopyInviteLink.setOnClickListener(v -> copyLink());

        btnShareWhatsApp.setOnClickListener(v -> {
            try {
                User user = userManager.getUser();
                String message = "Join Paisa loooo using my referral code " + user.getInviteCode() + " and get ₹100 instant bonus! https://paisaloooo.app/ref=" + user.getInviteCode();
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse("https://api.whatsapp.com/send?text=" + Uri.encode(message)));
                startActivity(intent);
            } catch (Exception e) {
                copyLink();
            }
        });

        btnShareTelegram.setOnClickListener(v -> {
            try {
                User user = userManager.getUser();
                String message = "Join Paisa loooo using my referral code " + user.getInviteCode() + " and get ₹100 instant bonus!";
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse("https://t.me/share/url?url=" + Uri.encode("https://paisaloooo.app/ref=" + user.getInviteCode()) + "&text=" + Uri.encode(message)));
                startActivity(intent);
            } catch (Exception e) {
                copyLink();
            }
        });

        btnNativeShare.setOnClickListener(v -> {
            User user = userManager.getUser();
            Intent shareIntent = new Intent(Intent.ACTION_SEND);
            shareIntent.setType("text/plain");
            shareIntent.putExtra(Intent.EXTRA_SUBJECT, "Paisa loooo Cash Rewards");
            shareIntent.putExtra(Intent.EXTRA_TEXT, "Join Paisa loooo using my referral code " + user.getInviteCode() + " and get ₹100 instant bonus!\nhttps://paisaloooo.app/ref=" + user.getInviteCode());
            startActivity(Intent.createChooser(shareIntent, "Share Referral Link via"));
        });

        return view;
    }

    private void copyLink() {
        if (getContext() != null) {
            ClipboardManager clipboard = (ClipboardManager) getContext().getSystemService(Context.CLIPBOARD_SERVICE);
            ClipData clip = ClipData.newPlainText("Paisa loooo Invite", etInviteLink.getText().toString());
            if (clipboard != null) {
                clipboard.setPrimaryClip(clip);
                Toast.makeText(getContext(), "📋 Invite Link Copied to Clipboard!", Toast.LENGTH_SHORT).show();
            }
        }
    }

    public void updateUI() {
        if (userManager != null && tvTotalReferredCount != null) {
            User user = userManager.getUser();
            int count = user.getReferralCount();
            long totalEarned = count * 200L;
            tvTotalReferredCount.setText(String.valueOf(count));
            tvTotalReferralEarned.setText("✨ Total Referral Earnings: ₹" + String.format("%,d", totalEarned));
            etInviteLink.setText("https://paisaloooo.app/ref=" + user.getInviteCode());
        }
    }
}
