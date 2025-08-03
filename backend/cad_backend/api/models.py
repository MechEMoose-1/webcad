from django.db import models

class Project(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name

class Sketch(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE)
    data = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Sketch {self.id} for {self.project.name}"