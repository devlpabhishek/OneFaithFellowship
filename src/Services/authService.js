
import { supabase } from "../lib/supabaseClient";

// SIGN UP
export const signUp = async ({ name, email, password }) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: name,
        first_name: name,
        surname: "",
        mobile_number: "",
      },
      emailRedirectTo: window.location.origin,
    },
  });

  if (error) throw error;

  return data;
};

// LOGIN
export const login = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  return data;
};

// LOGOUT
export const logout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
};

// UPDATE PROFILE
export const updateProfile = async ({
  firstName,
  surname,
  mobileNumber,
  email,
}) => {
  const { data, error } = await supabase.auth.updateUser({
    data: {
      first_name: firstName,
      surname: surname,
      mobile_number: mobileNumber,
      display_name: `${firstName} ${surname}`.trim(),
    },
  });

  if (error) throw error;

  // Update email separately if changed
  if (email && email !== data.user.email) {
    const { error: emailError } = await supabase.auth.updateUser({
      email,
    });

    if (emailError) throw emailError;
  }

  return data;
};
