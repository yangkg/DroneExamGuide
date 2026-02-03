package com.example.drone;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DashboardController {

    @GetMapping("/study/summary")
    public Map<String, Object> studySummary() {
        Map<String, Object> response = new HashMap<>();
        response.put("questionsDone", 4);
        response.put("accuracy", 0);
        response.put("currentModule", "多旋翼无人机 · 视距内驾驶员");
        response.put("bannerTitle", "航考通无人机");
        response.put("bannerSubtitle", "无人机培训机构专属小程序定制开发");
        return response;
    }

    @GetMapping("/study/practice")
    public List<Map<String, Object>> practiceOptions() {
        return Arrays.asList(
                option("顺序练习", "5/1306", "顺序练习"),
                option("随机练习", "随机30题", "随机练习"),
                option("智能练习", "AI精准推荐", "智能练习"),
                option("专项练习", "薄弱突破", "专项练习")
        );
    }

    @GetMapping("/exam/summary")
    public Map<String, Object> examSummary() {
        Map<String, Object> response = new HashMap<>();
        response.put("latest", "暂无记录");
        response.put("callToAction", "立即开始模拟考试");
        response.put("filter", "全部");
        return response;
    }

    @GetMapping("/exam/options")
    public List<Map<String, Object>> examOptions() {
        return Arrays.asList(
                option("模拟考试", "100题 · 120分钟", "模拟考试"),
                option("综合问答", "10题 · 20分钟", "综合问答"),
                option("真实考场模拟", "全真界面还原 · 沉浸式体验", "真实考场模拟")
        );
    }

    @GetMapping("/user/profile")
    public Map<String, Object> profile() {
        Map<String, Object> response = new HashMap<>();
        response.put("username", "用户369581");
        response.put("session", "第81期");
        response.put("coach", "教员：徐道超");
        response.put("latestExam", "--");
        response.put("days", 1);
        response.put("totalQuestions", 4);
        response.put("joinedAt", LocalDate.now().minusDays(18).toString());
        return response;
    }

    private Map<String, Object> option(String title, String subtitle, String action) {
        Map<String, Object> option = new HashMap<>();
        option.put("title", title);
        option.put("subtitle", subtitle);
        option.put("action", action);
        return option;
    }
}
