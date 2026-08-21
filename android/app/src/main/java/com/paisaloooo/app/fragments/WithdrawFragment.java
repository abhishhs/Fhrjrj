package com.paisaloooo.app.fragments;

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
import androidx.core.content.ContextCompat;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.paisaloooo.app.MainActivity;
import com.paisaloooo.app.R;
import com.paisaloooo.app.adapters.WithdrawalsAdapter;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.models.User;

public class WithdrawFragment extends Fragment {

    private TextView tvWithdrawBalance, tvEligibilityStatus, tvDetailsLabel;
    private Button btnMethodUPI, btnMethodPhonePe, btnMethodPaytm, btnMethodGPay, btnMethodBank, btnMethodUSDT;
    private EditText etPaymentDetails;
    private Button btnSubmitWithdraw;
    private RecyclerView rvWithdrawLive;
    private WithdrawalsAdapter adapter;
    private UserManager userManager;

    private String selectedMethod = "UPI";

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        View view = inflater.inflate(R.layout.fragment_withdraw, container, false);

        userManager = UserManager.getInstance(requireContext());

        tvWithdrawBalance = view.findViewById(R.id.tvWithdrawBalance);
        tvEligibilityStatus = view.findViewById(R.id.tvEligibilityStatus);
        tvDetailsLabel = view.findViewById(R.id.tvDetailsLabel);
        etPaymentDetails = view.findViewById(R.id.etPaymentDetails);
        btnSubmitWithdraw = view.findViewById(R.id.btnSubmitWithdraw);
        rvWithdrawLive = view.findViewById(R.id.rvWithdrawLive);

        btnMethodUPI = view.findViewById(R.id.btnMethodUPI);
        btnMethodPhonePe = view.findViewById(R.id.btnMethodPhonePe);
        btnMethodPaytm = view.findViewById(R.id.btnMethodPaytm);
        btnMethodGPay = view.findViewById(R.id.btnMethodGPay);
        btnMethodBank = view.findViewById(R.id.btnMethodBank);
        btnMethodUSDT = view.findViewById(R.id.btnMethodUSDT);

        rvWithdrawLive.setLayoutManager(new LinearLayoutManager(getContext()));
        adapter = new WithdrawalsAdapter(userManager.getLiveWithdrawals());
        rvWithdrawLive.setAdapter(adapter);

        setupMethodButtons();
        updateBalanceAndEligibility();

        btnSubmitWithdraw.setOnClickListener(v -> handleSubmitWithdraw());

        return view;
    }

    private void setupMethodButtons() {
        View.OnClickListener listener = v -> {
            int id = v.getId();
            resetMethodButtons();

            if (id == R.id.btnMethodUPI) {
                selectedMethod = "UPI";
                highlightButton(btnMethodUPI);
                tvDetailsLabel.setText("Enter UPI Details");
                etPaymentDetails.setHint("Enter your UPI ID or Mobile Number");
            } else if (id == R.id.btnMethodPhonePe) {
                selectedMethod = "PhonePe";
                highlightButton(btnMethodPhonePe);
                tvDetailsLabel.setText("Enter PhonePe Number");
                etPaymentDetails.setHint("Enter 10-digit PhonePe Mobile Number");
            } else if (id == R.id.btnMethodPaytm) {
                selectedMethod = "Paytm";
                highlightButton(btnMethodPaytm);
                tvDetailsLabel.setText("Enter Paytm Number");
                etPaymentDetails.setHint("Enter 10-digit Paytm Mobile Number");
            } else if (id == R.id.btnMethodGPay) {
                selectedMethod = "Google Pay";
                highlightButton(btnMethodGPay);
                tvDetailsLabel.setText("Enter Google Pay UPI / Mobile");
                etPaymentDetails.setHint("Enter GPay UPI ID or Mobile Number");
            } else if (id == R.id.btnMethodBank) {
                selectedMethod = "Bank Transfer";
                highlightButton(btnMethodBank);
                tvDetailsLabel.setText("Enter Bank Account & IFSC");
                etPaymentDetails.setHint("Enter Account No. & IFSC Code");
            } else if (id == R.id.btnMethodUSDT) {
                selectedMethod = "USDT (TRC20)";
                highlightButton(btnMethodUSDT);
                tvDetailsLabel.setText("Enter USDT TRC20 Wallet Address");
                etPaymentDetails.setHint("Enter TRC20 Wallet Address");
            }
        };

        btnMethodUPI.setOnClickListener(listener);
        btnMethodPhonePe.setOnClickListener(listener);
        btnMethodPaytm.setOnClickListener(listener);
        btnMethodGPay.setOnClickListener(listener);
        btnMethodBank.setOnClickListener(listener);
        btnMethodUSDT.setOnClickListener(listener);
    }

    private void resetMethodButtons() {
        Button[] buttons = {btnMethodUPI, btnMethodPhonePe, btnMethodPaytm, btnMethodGPay, btnMethodBank, btnMethodUSDT};
        for (Button btn : buttons) {
            btn.setBackgroundResource(R.drawable.btn_outline);
            btn.setTextColor(ContextCompat.getColor(requireContext(), R.color.text_secondary));
        }
    }

    private void highlightButton(Button btn) {
        btn.setBackgroundResource(R.drawable.btn_gradient);
        btn.setTextColor(ContextCompat.getColor(requireContext(), R.color.white));
    }

    private void updateBalanceAndEligibility() {
        User user = userManager.getUser();
        tvWithdrawBalance.setText("₹" + String.format("%,d", user.getBalance()));

        if (user.getBalance() >= 2000) {
            tvEligibilityStatus.setText("✓ You are eligible to withdraw cash!");
            tvEligibilityStatus.setTextColor(ContextCompat.getColor(requireContext(), R.color.success));
            btnSubmitWithdraw.setEnabled(true);
            btnSubmitWithdraw.setBackgroundResource(R.drawable.btn_gradient);
        } else {
            tvEligibilityStatus.setText("⚠️ Minimum withdrawal amount is ₹2,000. Keep earning!");
            tvEligibilityStatus.setTextColor(ContextCompat.getColor(requireContext(), R.color.warning));
            btnSubmitWithdraw.setEnabled(false);
            btnSubmitWithdraw.setBackgroundResource(R.drawable.btn_outline);
        }
    }

    private void handleSubmitWithdraw() {
        String details = etPaymentDetails.getText().toString().trim();
        if (details.isEmpty()) {
            Toast.makeText(getContext(), "Please enter your valid " + selectedMethod + " details", Toast.LENGTH_SHORT).show();
            return;
        }

        User user = userManager.getUser();
        if (user.getBalance() < 2000) {
            Toast.makeText(getContext(), "Minimum withdrawal amount is ₹2,000", Toast.LENGTH_SHORT).show();
            return;
        }

        boolean success = userManager.withdraw(2000, selectedMethod, details);
        if (success) {
            etPaymentDetails.setText("");
            updateBalanceAndEligibility();
            adapter.notifyDataSetChanged();
            if (getActivity() instanceof MainActivity) {
                ((MainActivity) getActivity()).updateBalanceHeader();
            }
            Toast.makeText(getContext(), "🎉 Withdrawal request of ₹2,000 via " + selectedMethod + " submitted successfully!", Toast.LENGTH_LONG).show();
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        updateBalanceAndEligibility();
    }
}
