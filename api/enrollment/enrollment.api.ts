import { axiosInstance } from '@/api/axiosInstance';
import { ENDPOINTS } from '@/api/endpoints';
import {
  InitiatePaymentPayload,
  InitiatePaymentResponse,
  SubmitEnrollmentResponse,
} from '@/typescript/interface/enrollment.interface';
import { ApiEnvelope } from '@/typescript/types/common.types';

export async function submitEnrollmentForm(
  formData: FormData,
): Promise<SubmitEnrollmentResponse> {
  const { data } = await axiosInstance.post<ApiEnvelope<SubmitEnrollmentResponse>>(
    ENDPOINTS.ENROLLMENTS,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  );
  return data.data;
}

export async function initiateEnrollmentPayment(
  payload: InitiatePaymentPayload,
): Promise<InitiatePaymentResponse> {
  const { data } = await axiosInstance.post<ApiEnvelope<InitiatePaymentResponse>>(
    ENDPOINTS.INITIATE_PAYMENT,
    payload,
  );
  return data.data;
}
