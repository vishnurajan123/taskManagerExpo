import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { CustomInput } from '@components';
import { useRegister } from '@hooks';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

export function RegisterScreen() {
  const { formik, profileImage, profileImageError, selectImage, goToLogin } = useRegister();

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Create an account</Text>
        <Text style={styles.subtitle}>Connect with your friends today!</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.imagePickerContainer}>
          <TouchableOpacity onPress={selectImage} style={styles.imagePicker}>
            {profileImage?.uri ? (
              <Image
                source={{ uri: profileImage.uri }}
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imagePlaceholderText}>📷</Text>
              </View>
            )}
          </TouchableOpacity>
          <Text style={styles.imagePickerLabel}>Profile Picture</Text>
          {profileImageError ? (
            <Text style={styles.imageErrorText}>{profileImageError}</Text>
          ) : null}
        </View>

        <View>
          <CustomInput
            label="Name"
            placeholder="Enter your name"
            onChangeText={formik.handleChange('name')}
            onBlur={formik.handleBlur('name')}
            value={formik.values.name}
            error={formik.errors.name}
            touched={formik.touched.name}
          />
          <CustomInput
            label="Email Address"
            placeholder="Enter your email"
            onChangeText={formik.handleChange('email')}
            onBlur={formik.handleBlur('email')}
            value={formik.values.email}
            error={formik.errors.email}
            touched={formik.touched.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            label="Password"
            placeholder="Please Enter Your Password"
            onChangeText={formik.handleChange('password')}
            onBlur={formik.handleBlur('password')}
            value={formik.values.password}
            error={formik.errors.password}
            touched={formik.touched.password}
            isPassword
          />

          <CustomInput
            label="Confirm Password"
            placeholder="Please Confirm Your Password"
            onChangeText={formik.handleChange('confirmPassword')}
            onBlur={formik.handleBlur('confirmPassword')}
            value={formik.values.confirmPassword}
            error={formik.errors.confirmPassword}
            touched={formik.touched.confirmPassword}
            isPassword
          />

          <TouchableOpacity
            style={[
              styles.registerButton,
              formik.isSubmitting && styles.buttonDisabled,
            ]}
            onPress={() => formik.handleSubmit()}
            disabled={formik.isSubmitting}
          >
            <Text style={styles.registerButtonText}>
              {formik.isSubmitting ? 'Creating Account...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={goToLogin}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3b0086',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e0e0',
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 40,
    minHeight: '75%',
  },
  imagePickerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  imageErrorText: {
    marginTop: 6,
    fontSize: 12,
    color: '#e53935',
    fontWeight: '500',
  },
  imagePicker: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#4a00b0',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderText: {
    fontSize: 32,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  imagePickerLabel: {
    marginTop: 8,
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  registerButton: {
    backgroundColor: '#4a00b0',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loginText: {
    color: '#666666',
    fontSize: 14,
  },
  loginLink: {
    color: '#4a00b0',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
