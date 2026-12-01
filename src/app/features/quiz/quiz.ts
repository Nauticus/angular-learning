import { Component, inject, signal, computed } from '@angular/core';
import { QuizService, Question, QuizStage } from '../../core/services/quiz.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [],
  template: `
    <section class="quiz-container">
      @if (!selectedStage()) {
        <div class="stage-selection">
          <h1>Angular Mastery Quiz</h1>
          <p>Select a stage to begin your challenge:</p>
          <div class="stage-grid">
            @for (stage of stages(); track stage.id) {
              <button class="stage-card" (click)="startQuiz(stage)">
                <h3>{{ stage.name }}</h3>
                <p>{{ stage.questions.length }} Questions</p>
              </button>
            }
          </div>
        </div>
      } @else if (!finished()) {
        <div class="quiz-header">
          <h1>{{ selectedStage()?.name }}</h1>
          <p>Question {{ currentIndex() + 1 }} of {{ questions().length }}</p>
          <div class="progress-bar">
            <div class="progress" [style.width]="progress()"></div>
          </div>
        </div>

        <div class="question-card">
          <h2>{{ currentQuestion().text }}</h2>
          <div class="options">
            @for (option of currentQuestion().options; track $index) {
              <button 
                [class.selected]="selectedOption() === $index" 
                (click)="selectOption($index)">
                {{ option }}
              </button>
            }
          </div>
          <button class="next-btn" [disabled]="selectedOption() === null" (click)="next()">
            {{ currentIndex() === questions().length - 1 ? 'Finish' : 'Next' }}
          </button>
        </div>
      } @else {
        <div class="result-card">
          <h1 >Quiz Complete!</h1>
          <h3 style="color: #666;">Stage: {{ selectedStage()?.name }}</h3>
          <p class="score">Your Score: {{ score() }} / {{ questions().length }}</p>
          <div class="review">
            @for (res of results(); track res.id) {
              <div class="review-item" [class.correct]="res.isCorrect">
                <strong>Q: {{ res.text }}</strong><br>
                <span>Your answer: {{ res.userAnswer }}</span><br>
                @if (!res.isCorrect) {
                  <span class="wrong">Correct: {{ res.correctAnswer }}</span>
                }
              </div>
            }
          </div>
          <button class="save-btn" (click)="saveResults()">Save Results to Disk</button>
          <button class="retry-btn" (click)="retry()">Try Again</button>
          <button class="home-btn" (click)="exitQuiz()">Back to Stages</button>
        </div>
      }
    </section>
  `,
  styles: [`
    .quiz-container { max-width: 600px; margin: 2rem auto; font-family: system-ui, sans-serif; }
    .stage-selection { text-align: center; }
    .stage-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem; }
    .stage-card { padding: 1.5rem; border: 1px solid #ddd; border-radius: 1rem; background: white; cursor: pointer; transition: all 0.2s; text-align: center; }
    .stage-card:hover { border-color: #1a73e8; background: #f8fbff; transform: translateY(-5px); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .stage-card h3 { margin: 0 0 0.5rem 0; color: #1a73e8; }
    .quiz-header { text-align: center; margin-bottom: 2rem; }
    .progress-bar { background: #eee; height: 8px; border-radius: 4px; overflow: hidden; margin-top: 1rem; }
    .progress { background: #1a73e8; height: 100%; transition: width 0.3s ease; }
    .question-card { background: #fff; border: 1px solid #ddd; border-radius: 1rem; padding: 2rem; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .options { display: grid; gap: 0.75rem; margin: 1.5rem 0; }
    .options button { padding: 1rem; text-align: left; border: 1px solid #ddd; border-radius: 0.5rem; background: white; cursor: pointer; transition: all 0.2s; }
    .options button:hover { border-color: #1a73e8; background: #f8fbff; }
    .options button.selected { border-color: #1a73e8; background: #e8f0fe; font-weight: bold; }
    .next-btn { width: 100%; padding: 1rem; background: #1a73e8; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: bold; }
    .next-btn:disabled { background: #ccc; cursor: not-allowed; }
    .result-card { text-align: center; background: white; padding: 2rem; border-radius: 1rem; border: 1px solid #ddd; }
    .score { font-size: 2rem; font-weight: bold; margin: 1rem 0; }
    .review { text-align: left; margin: 2rem 0; max-height: 400px; overflow-y: auto; display: grid; gap: 1rem; }
    .review-item { padding: 1rem; border-radius: 0.5rem; background: #f9f9f9; border-left: 4px solid #ddd; }
    .review-item.correct { border-left-color: #188038; background: #f0fdf4; }
    .wrong { color: #d93025; font-size: 0.9rem; font-weight: bold; }
    .save-btn { background: #188038; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer; font-weight: bold; margin-right: 1rem; }
    .retry-btn { background: #eee; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer; margin-right: 1rem;}
    .home-btn { background: #1a73e8; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer; }
  `]
})
export class QuizComponent {
  private quizService = inject(QuizService);
  private http = inject(HttpClient);

  readonly stages = this.quizService.stages;
  readonly selectedStage = signal<QuizStage | null>(null);
  readonly currentIndex = signal(0);
  readonly selectedOption = signal<number | null>(null);
  readonly finished = signal(false);
  readonly results = signal<any[]>([]);

  readonly questions = computed(() => {
    const stage = this.selectedStage();
    return stage ? stage.questions : [];
  });

  readonly currentQuestion = computed(() => {
    const qs = this.questions();
    return qs[this.currentIndex()];
  });

  readonly progress = computed(() => {
    const qs = this.questions();
    return qs.length ? `${((this.currentIndex() + 1) / qs.length) * 100}%` : '0%';
  });

  readonly score = computed(() => this.results().filter(r => r.isCorrect).length);

  startQuiz(stage: QuizStage) {
    this.selectedStage.set(stage);
    this.currentIndex.set(0);
    this.results.set([]);
    this.finished.set(false);
    this.selectedOption.set(null);
  }

  selectOption(index: number) {
    this.selectedOption.set(index);
  }

  next() {
    const q = this.currentQuestion();
    const opt = this.selectedOption();

    this.results.update(prev => [...prev, {
      id: q.id,
      text: q.text,
      userAnswer: q.options[opt!],
      correctAnswer: q.options[q.correctAnswer],
      isCorrect: opt === q.correctAnswer
    }]);

    if (this.currentIndex() < this.questions().length - 1) {
      this.currentIndex.update(v => v + 1);
      this.selectedOption.set(null);
    } else {
      this.finished.set(true);
    }
  }

  async saveResults() {
    try {
      await this.http.post('/api/save-quiz', {
        stage: this.selectedStage()?.name,
        score: this.score(),
        total: this.questions().length,
        details: this.results()
      }).toPromise();
      alert('Results saved to disk!');
    } catch (e) {
      alert('Failed to save results.');
    }
  }

  retry() {
    this.currentIndex.set(0);
    this.results.set([]);
    this.finished.set(false);
    this.selectedOption.set(null);
  }

  exitQuiz() {
    this.selectedStage.set(null);
  }
}
