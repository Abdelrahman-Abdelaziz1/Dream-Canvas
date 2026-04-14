'use server'

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

interface AuthResponse {
    error: null | string;
    success: boolean;
    data: unknown | null;
}

/**
 * Signs up a new user and adds their full name to their metadata.
 */
export async function signup(formdata: FormData): Promise<AuthResponse> {
    const supabase = await createClient();

    const email = formdata.get('email') as string;
    const password = formdata.get('password') as string;
    const full_name = formdata.get('full_name') as string;

    const { data: signupData, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: full_name,
            }
        }
    });

    return {
        error: error ? error.message : null,
        success: !error,
        data: signupData || null
    };
}

/**
 * Authenticates an existing user.
 */
export async function login(formdata: FormData): Promise<AuthResponse> {
    const supabase = await createClient();

    const email = formdata.get('email') as string;
    const password = formdata.get('password') as string;

    const { data: signInData, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    return {
        error: error ? error.message : null,
        success: !error,
        data: signInData || null
    };
}

/**
 * Logs the user out and redirects to the login page.
 */
export async function logout(): Promise<void> {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
}

/**
 * Updates the user's public profile metadata (e.g., Full Name).
 * Required by AccountForm.tsx
 */
export async function updateProfile(formdata: FormData): Promise<AuthResponse> {
    const supabase = await createClient();
    const full_name = formdata.get('full_name') as string;

    const { data, error } = await supabase.auth.updateUser({
        data: { full_name }
    });

    return {
        error: error ? error.message : null,
        success: !error,
        data: data || null
    };
}

/**
 * Updates the user's password while they are logged in.
 * Required by ChangePasswordForm.tsx
 */
export async function changePassword(formdata: FormData): Promise<AuthResponse> {
    const supabase = await createClient();
    const password = formdata.get('password') as string;

    const { data, error } = await supabase.auth.updateUser({
        password: password
    });

    return {
        error: error ? error.message : null,
        success: !error,
        data: data || null
    };
}

/**
 * Sends a password reset email to the user.
 * Required by SecuritySettings.tsx
 */
export async function resetPassword(email: string): Promise<AuthResponse> {
    const supabase = await createClient();
    
    // Replace the URL with your actual production URL or a variable
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback?next=/account/update-password`,
    });

    return {
        error: error ? error.message : null,
        success: !error,
        data: data || null
    };
}