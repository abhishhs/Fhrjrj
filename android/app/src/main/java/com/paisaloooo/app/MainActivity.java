package com.paisaloooo.app;

import android.app.Dialog;
import android.os.Bundle;
import android.view.ViewGroup;
import android.view.Window;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.Fragment;
import androidx.fragment.app.FragmentTransaction;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import com.paisaloooo.app.data.UserManager;
import com.paisaloooo.app.fragments.EarnFragment;
import com.paisaloooo.app.fragments.HomeFragment;
import com.paisaloooo.app.fragments.InviteFragment;
import com.paisaloooo.app.fragments.TopFragment;
import com.paisaloooo.app.fragments.WithdrawFragment;
import com.paisaloooo.app.models.User;

public class MainActivity extends AppCompatActivity {

    private TextView tvTopBalance;
    private BottomNavigationView bottomNavigationView;
    private ImageView btnMenu;
    private LinearLayout layoutTopBalanceChip;

    private UserManager userManager;

    private HomeFragment homeFragment;
    private EarnFragment earnFragment;
    private TopFragment topFragment;
    private InviteFragment inviteFragment;
    private WithdrawFragment withdrawFragment;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        userManager = UserManager.getInstance(this);

        tvTopBalance = findViewById(R.id.tvTopBalance);
        bottomNavigationView = findViewById(R.id.bottom_navigation);
        btnMenu = findViewById(R.id.btnMenu);
        layoutTopBalanceChip = findViewById(R.id.layoutTopBalanceChip);

        homeFragment = new HomeFragment();
        earnFragment = new EarnFragment();
        topFragment = new TopFragment();
        inviteFragment = new InviteFragment();
        withdrawFragment = new WithdrawFragment();

        loadFragment(homeFragment);
        updateBalanceHeader();

        bottomNavigationView.setOnItemSelectedListener(item -> {
            int itemId = item.getItemId();
            if (itemId == R.id.nav_home) {
                loadFragment(homeFragment);
                return true;
            } else if (itemId == R.id.nav_earn) {
                loadFragment(earnFragment);
                return true;
            } else if (itemId == R.id.nav_top) {
                loadFragment(topFragment);
                return true;
            } else if (itemId == R.id.nav_invite) {
                loadFragment(inviteFragment);
                return true;
            } else if (itemId == R.id.nav_withdraw) {
                loadFragment(withdrawFragment);
                return true;
            }
            return false;
        });

        btnMenu.setOnClickListener(v -> showProfileDialog());
        layoutTopBalanceChip.setOnClickListener(v -> navigateToTab(R.id.nav_withdraw));
    }

    public void loadFragment(Fragment fragment) {
        FragmentTransaction transaction = getSupportFragmentManager().beginTransaction();
        transaction.setCustomAnimations(android.R.anim.fade_in, android.R.anim.fade_out);
        transaction.replace(R.id.fragment_container, fragment);
        transaction.commit();
        updateBalanceHeader();
    }

    public void navigateToTab(int navId) {
        if (bottomNavigationView != null) {
            bottomNavigationView.setSelectedItemId(navId);
        }
    }

    public void updateBalanceHeader() {
        if (userManager != null && tvTopBalance != null) {
            User user = userManager.getUser();
            tvTopBalance.setText("₹" + String.format("%,d", user.getBalance()));
        }
    }

    private void showProfileDialog() {
        Dialog dialog = new Dialog(this);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog.setContentView(R.layout.dialog_profile);
        if (dialog.getWindow() != null) {
            dialog.getWindow().setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            dialog.getWindow().setBackgroundDrawableResource(android.R.color.transparent);
        }

        User user = userManager.getUser();
        EditText etName = dialog.findViewById(R.id.etDialogName);
        EditText etEmail = dialog.findViewById(R.id.etDialogEmail);
        EditText etMobile = dialog.findViewById(R.id.etDialogMobile);
        Button btnSave = dialog.findViewById(R.id.btnSaveProfile);
        Button btnClose = dialog.findViewById(R.id.btnCloseDialog);

        etName.setText(user.getFullName());
        etEmail.setText(user.getEmail());
        etMobile.setText(user.getMobile());

        btnSave.setOnClickListener(v -> {
            String name = etName.getText().toString().trim();
            String email = etEmail.getText().toString().trim();
            String mobile = etMobile.getText().toString().trim();
            if (name.isEmpty() || email.isEmpty() || mobile.isEmpty()) {
                Toast.makeText(this, "Please fill in all fields", Toast.LENGTH_SHORT).show();
                return;
            }
            userManager.updateUserProfile(name, email, mobile);
            Toast.makeText(this, "Profile updated successfully!", Toast.LENGTH_SHORT).show();
            dialog.dismiss();
        });

        btnClose.setOnClickListener(v -> dialog.dismiss());

        dialog.show();
    }
}
