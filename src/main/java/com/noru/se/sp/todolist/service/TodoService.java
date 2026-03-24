package com.noru.se.sp.todolist.service;

import com.noru.se.sp.todolist.model.Todo;
import com.noru.se.sp.todolist.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    public Optional<Todo> getTodoById(Long id) {
        return todoRepository.findById(id);
    }

    public Todo createTodo(String title) {
        Todo todo = new Todo(title);
        return todoRepository.save(todo);
    }

    public Optional<Todo> updateTodo(Long id, String title, Boolean completed) {
        return todoRepository.findById(id).map(todo -> {
            if (title != null) todo.setTitle(title);
            if (completed != null) todo.setCompleted(completed);
            return todoRepository.save(todo);
        });
    }

    public Optional<Todo> toggleComplete(Long id) {
        return todoRepository.findById(id).map(todo -> {
            todo.setCompleted(!todo.isCompleted());
            return todoRepository.save(todo);
        });
    }

    public boolean deleteTodo(Long id) {
        if (todoRepository.existsById(id)) {
            todoRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
