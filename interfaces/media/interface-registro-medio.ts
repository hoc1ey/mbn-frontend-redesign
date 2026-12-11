export type MediaType = "TV" | "Radio" | "Web";

export type MediaAudienceAge = "15-17" | "18-24" | "25-34" | "35-44" | "44+";

export type MediaMonthlyContent = "Si" | "No";

export interface RegistroMedioFormValues {
  mediaName: string;
  address: string;
  email: string;
  contactName: string;
  landlinePhone: string;
  mobilePhone: string;
  mediaType: MediaType | "";
  audienceAge: MediaAudienceAge | "";
  genres: string[];
  receiveMonthlyContent: MediaMonthlyContent;
}

export interface RegistroMedioActionResponse {
  success: boolean;
  message?: string;
  reg_id?: number;
  error?: string;
}

export type RegistroMedioResult =
  | {
      estado: "exito";
      response: Omit<RegistroMedioActionResponse, "success" | "error">;
    }
  | { estado: "error"; mensaje: string };
