"use client";

import { useState } from "react";
import { QuizQuestion } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

interface QuizProps {
  questions: QuizQuestion[];
}

export function Quiz({ questions }: QuizProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: optionIndex,
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  }

  const getScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswerIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="space-y-8">
      {questions.map((q, qIndex) => (
        <Card key={qIndex} className="bg-card">
          <CardHeader>
            <p className="font-semibold text-lg">{`Câu ${qIndex + 1}: ${q.question}`}</p>
          </CardHeader>
          <CardContent>
            <RadioGroup
              onValueChange={(value) => handleAnswerChange(qIndex, parseInt(value))}
              value={selectedAnswers[qIndex]?.toString()}
              disabled={submitted}
              className="space-y-3"
            >
              {q.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === oIndex;
                const isCorrect = q.correctAnswerIndex === oIndex;
                let stateClass = "";
                if (submitted) {
                  if (isCorrect) {
                    stateClass = "bg-green-100 dark:bg-green-900 border-green-500";
                  } else if (isSelected && !isCorrect) {
                    stateClass = "bg-red-100 dark:bg-red-900 border-red-500";
                  }
                }

                return (
                  <Label
                    key={oIndex}
                    htmlFor={`q${qIndex}-o${oIndex}`}
                    className={`flex items-center gap-4 rounded-md border p-4 transition-colors hover:bg-muted/50 cursor-pointer ${stateClass}`}
                  >
                    <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-o${oIndex}`} />
                    <span>{option}</span>
                  </Label>
                );
              })}
            </RadioGroup>
          </CardContent>
          {submitted && (
            <CardFooter className="flex flex-col items-start bg-muted/50 p-4 rounded-b-lg">
                <div className="flex items-center">
                    {selectedAnswers[qIndex] === q.correctAnswerIndex ? (
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2"/>
                    ) : (
                        <XCircle className="h-5 w-5 text-red-600 mr-2"/>
                    )}
                    <p className="font-semibold">
                        {selectedAnswers[qIndex] === q.correctAnswerIndex ? "Chính xác!" : "Chưa chính xác."}
                    </p>
                </div>
              <p className="mt-2 text-sm text-muted-foreground pl-7">{q.explanation}</p>
            </CardFooter>
          )}
        </Card>
      ))}
      <div className="text-center mt-8">
        {submitted ? (
            <div className="flex flex-col items-center gap-4">
                 <p className="text-xl font-bold">
                    Bạn đã trả lời đúng {getScore()} / {questions.length} câu hỏi.
                </p>
                <Button onClick={handleReset} variant="outline">Làm lại</Button>
            </div>
        ) : (
            <Button onClick={handleSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90" size="lg">Kiểm tra đáp án</Button>
        )}
      </div>
    </div>
  );
}
