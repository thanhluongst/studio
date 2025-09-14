"use server";

import { z } from "zod";
import {
  personalizedStudyRecommendations,
  PersonalizedStudyRecommendationsInput,
} from "@/ai/flows/personalized-study-recommendations";

const recommendationSchema = z.object({
  knowledgeLevel: z.string().min(1, "Vui lòng chọn trình độ kiến thức."),
  learningProgress: z.string().min(1, "Vui lòng mô tả tiến độ học tập."),
  preferredTopics: z.string().min(1, "Vui lòng nhập chủ đề yêu thích."),
});

type State = {
  message?: string | null;
  recommendations?: string | null;
  errors?: {
    knowledgeLevel?: string[];
    learningProgress?: string[];
    preferredTopics?: string[];
  } | null;
};

export async function getStudyRecommendations(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = recommendationSchema.safeParse({
    knowledgeLevel: formData.get("knowledgeLevel"),
    learningProgress: formData.get("learningProgress"),
    preferredTopics: formData.get("preferredTopics"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại các trường.",
    };
  }

  try {
    const result = await personalizedStudyRecommendations(
      validatedFields.data as PersonalizedStudyRecommendationsInput
    );
    if (result.recommendations) {
      return { recommendations: result.recommendations, message: "Đã tạo đề xuất thành công!" };
    } else {
      return { message: "Không thể tạo đề xuất vào lúc này. Vui lòng thử lại sau." };
    }
  } catch (error) {
    console.error(error);
    return { message: "Đã xảy ra lỗi khi tạo đề xuất. Vui lòng thử lại sau." };
  }
}
