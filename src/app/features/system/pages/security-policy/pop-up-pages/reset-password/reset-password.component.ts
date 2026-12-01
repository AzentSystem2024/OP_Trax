import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  NgModule,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  DxButtonModule,
  DxPopupModule,
  DxTextBoxModule,
  DxTooltipModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { NotificationService } from "src/app/services/notification.service";
import { UserMasterService } from 'src/app/features/masters/services/user-master.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnChanges {
  @Input() formdata: any;
  @Output() closeForm = new EventEmitter();

  generatedPassword: string = '';
  tooltipVisible = false;
  securityPolicyData: any;
  loginuserId: any;
  formData: any;
  newFormData: any;

  constructor(private userMasterService: UserMasterService, private notificationService: NotificationService) {
    this.loginuserId = sessionStorage.getItem('UserID');
    console.log(this.loginuserId, 'userid');

    this.generatedPassword = this.generateRandomPassword();

    this.userMasterService.getUserSecurityPolicityData().subscribe({
      next: (res: any) => {
        this.securityPolicyData =
          res && Array.isArray(res.data) && res.data.length > 0
            ? res.data[0]
            : null;
        console.log('user security policy data', this.securityPolicyData);
        this.generatedPassword = this.generateRandomPassword();
      },
      error: (err: any) => {
        console.error('Error fetching user security policy data:', err);
        this.securityPolicyData = null;
        this.generatedPassword = this.generateRandomPassword();
      },
    });

    this.formData = {
      NewPassword: '',
      ChangePasswordOnLogin: true,
      ModifiedFrom: this.loginuserId,
      UserID: '',
    };
    this.newFormData = this.formData;
  }

  generateRandomPassword(): string {
    const hasPolicy = !!(
      this.securityPolicyData &&
      typeof this.securityPolicyData === 'object' &&
      Object.keys(this.securityPolicyData).length > 0
    );

    // Fetch the minimum length from security policy; default to 8 if not provided or if no policy data
    const minLength = Math.max(
      (hasPolicy && this.securityPolicyData?.MinimumLength) || 8,
      8,
    );

    // Set a maximum length (e.g., 12) or based on your requirement
    const maxLength = 12;

    // Calculate random length between minLength and maxLength
    const length =
      Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;

    const specialChars = '@#$%&*';
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';

    // If the security policy has no data, use all conditions as true
    const useNumbers = hasPolicy ? !!this.securityPolicyData?.Numbers : true;
    const useUppercase = hasPolicy
      ? !!this.securityPolicyData?.UppercaseCharacters
      : true;
    const useLowercase = hasPolicy
      ? !!this.securityPolicyData?.LowercaseCharacters
      : true;
    const useSpecial = hasPolicy
      ? !!this.securityPolicyData?.SpecialCharacters
      : true;

    // Initialize password and characters array
    let password = '';
    const characters: string[] = [];
    const requiredCharacters: string[] = [];

    // Include character sets and ensure at least one character from each selected set
    if (useNumbers) {
      characters.push(numbers);
      requiredCharacters.push(
        numbers.charAt(Math.floor(Math.random() * numbers.length)),
      );
    }
    if (useUppercase) {
      characters.push(upperCase);
      requiredCharacters.push(
        upperCase.charAt(Math.floor(Math.random() * upperCase.length)),
      );
    }
    if (useLowercase) {
      characters.push(lowerCase);
      requiredCharacters.push(
        lowerCase.charAt(Math.floor(Math.random() * lowerCase.length)),
      );
    }
    if (useSpecial) {
      characters.push(specialChars);
      requiredCharacters.push(
        specialChars.charAt(Math.floor(Math.random() * specialChars.length)),
      );
    }

    // Ensure there are character sets to choose from (fallback to all if none selected)
    if (characters.length === 0) {
      characters.push(numbers, upperCase, lowerCase, specialChars);
      requiredCharacters.push(
        numbers.charAt(Math.floor(Math.random() * numbers.length)),
        upperCase.charAt(Math.floor(Math.random() * upperCase.length)),
        lowerCase.charAt(Math.floor(Math.random() * lowerCase.length)),
        specialChars.charAt(Math.floor(Math.random() * specialChars.length)),
      );
    }

    // Add at least one character of each required type to the password
    requiredCharacters.forEach((char) => (password += char));

    // Calculate remaining length to fill
    const remainingLength = Math.max(length - requiredCharacters.length, 0);

    // Fill the rest of the password with random characters from the selected sets
    for (let i = 0; i < remainingLength; i++) {
      const charSet = characters[Math.floor(Math.random() * characters.length)];
      password += charSet.charAt(Math.floor(Math.random() * charSet.length));
    }

    // Shuffle the password to ensure randomness
    password = password
      .split('')
      .sort(() => 0.5 - Math.random())
      .join('');

    return password;
  }

  refreshPassword(): void {
    this.generatedPassword = this.generateRandomPassword(); // Call your existing method to generate a random password
  }

  copyToClipboard(): void {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(this.generatedPassword)
        .then(() => {
          this.tooltipVisible = true;
          console.log('Password copied to clipboard');
        })
        .catch((err) => {
          console.error('Error copying password to clipboard', err);
          // You can show an error message to the user here
        });
    } else {
      // Fallback for non-HTTPS environments (e.g. cloud deployment over HTTP)
      const textArea = document.createElement('textarea');
      textArea.value = this.generatedPassword;
      
      // Prevent scrolling to bottom of page
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      
      textArea.focus();
      textArea.select();
      
      try {
        const successful = document.execCommand('copy');
        if (successful) {
          this.tooltipVisible = true;
          console.log('Password copied to clipboard using fallback');
        } else {
          console.error('Fallback: Copying text command was unsuccessful');
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
      }
      
      document.body.removeChild(textArea);
    }
  }

  ResetPassword() {
    console.log(this.newFormData, 'formdata');
    this.userMasterService.reset_Password(this.newFormData).subscribe((data) => {
      try {
        if (data.message === 'Success') {
          this.notificationService.showNotification('Password reset done successfully', 'success');
          this.close();
        }
      } catch (error) {
        this.notificationService.showNotification('Password reset operation failed', 'error');
      }
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.formdata && changes.formdata.currentValue) {
      console.log(this.formdata, '..............');
      this.formData.UserID = this.formdata;
    }
  }

  close() {
    this.closeForm.emit();
  }
}
@NgModule({
  imports: [
    CommonModule,
    DxTextBoxModule,
    DxButtonModule,
    DxValidatorModule,
    BrowserModule,
    DxTooltipModule,
    DxPopupModule,
  ],
  providers: [],
  declarations: [ResetPasswordComponent],
  exports: [ResetPasswordComponent],
})
export class ResetPasswordModule {}
