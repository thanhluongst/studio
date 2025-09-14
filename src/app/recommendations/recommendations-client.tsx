"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getStudyRecommendations } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const initialState = {
  message: null,
  errors: null,
  recommendations: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Tạo đề xuất
    </Button>
  );
}

export function RecommendationsClient() {
  const [state, formAction] = useFormState(getStudyRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.recommendations) {
      toast({
        title: "Lỗi",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Thông tin của bạn</CardTitle>
          <CardDescription>
            Cung cấp thông tin dưới đây để nhận được lộ trình ôn tập phù hợp nhất.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="knowledgeLevel">Trình độ hiện tại</Label>
            <Select name="knowledgeLevel" required>
              <SelectTrigger id="knowledgeLevel">
                <SelectValue placeholder="Chọn trình độ của bạn" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Sơ cấp (Mới bắt đầu)</SelectItem>
                <SelectItem value="intermediate">Trung cấp (Đã có kiến thức cơ bản)</SelectItem>
                <SelectItem value="advanced">Nâng cao (Tự tin với kiến thức)</SelectItem>
              </SelectContent>
            </Select>
            {state.errors?.knowledgeLevel && <p className="text-sm text-destructive">{state.errors.knowledgeLevel[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="learningProgress">Tiến độ học tập gần đây</Label>
            <Textarea
              id="learningProgress"
              name="learningProgress"
              placeholder="Ví dụ: Em vừa học xong về phần cứng, đang gặp khó khăn ở phần mạng máy tính..."
              required
              rows={4}
            />
             {state.errors?.learningProgress && <p className="text-sm text-destructive">{state.errors.learningProgress[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredTopics">Chủ đề muốn tập trung</Label>
            <Textarea
              id="preferredTopics"
              name="preferredTopics"
              placeholder="Ví dụ: Em muốn ôn tập kỹ về thuật toán và các câu lệnh lặp."
              required
              rows={3}
            />
             {state.errors?.preferredTopics && <p className="text-sm text-destructive">{state.errors.preferredTopics[0]}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>

      {state.recommendations && (
        <div className="p-6 pt-0">
          <Card className="bg-primary/10">
            <CardHeader>
              <CardTitle>Lộ trình đề xuất cho bạn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                 {state.recommendations.split('- ').filter(item => item.trim() !== '').map((item, index) => (
                    <p key={index} className="mb-2">{`- ${item}`}</p>
                 ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </Card>
  );
}
