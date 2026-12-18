package views

import (
	"context"
	"strings"
	"testing"

	"github.com/cristianadrielbraun/gofer/internal/i18n"
	"github.com/cristianadrielbraun/gofer/internal/models"
)

func TestRegionalSettingsRenderInTheRequestLanguage(t *testing.T) {
	render := func(locale i18n.Locale, settings map[string]string) string {
		var out strings.Builder
		ctx := i18n.WithLocale(context.Background(), locale)
		if err := SettingsPage(nil, models.SyncSettings{}, "regional", settings, nil).Render(ctx, &out); err != nil {
			t.Fatal(err)
		}
		return out.String()
	}
	english := render(i18n.English, map[string]string{})
	if !strings.Contains(english, ">Language</h4>") || !strings.Contains(english, "Automatic") {
		t.Fatal("English page lacks the Language row")
	}
	spanish := render("es", map[string]string{i18n.SettingKey: "es"})
	for _, want := range []string{">Idioma</h4>", ">Zona horaria</h4>", "Idioma y región", `value="es"`} {
		if !strings.Contains(spanish, want) {
			t.Errorf("Spanish page lacks %q", want)
		}
	}
	if strings.Contains(spanish, ">Timezone</h4>") {
		t.Error("Spanish page still shows the English Timezone heading")
	}
	// Each language is listed in its own name, whatever the page language.
	if !strings.Contains(spanish, "English") || !strings.Contains(english, "Español") {
		t.Error("language names are not shown in their own language")
	}
}

func TestPageLangFollowsTheRequest(t *testing.T) {
	if got := pageLang(i18n.WithLocale(context.Background(), "es")); got != "es" {
		t.Fatalf("pageLang = %q", got)
	}
	if got := pageLang(context.Background()); got != "en" {
		t.Fatalf("default pageLang = %q", got)
	}
}

// Lists of names use the page language's comma: Chinese writes "A、B 和 C".
func TestListsUseTheLanguagesComma(t *testing.T) {
	cases := []struct {
		locale i18n.Locale
		want   string
	}{
		{i18n.English, "Inbox, Sent and Trash"},
		{"es", "Inbox, Sent y Trash"},
		{"zh-cn", "Inbox、Sent 和 Trash"},
		{"ja", "Inbox、Sent、Trash"},
	}
	for _, c := range cases {
		ctx := i18n.WithLocale(context.Background(), c.locale)
		if got := settingsJoinAnd(ctx, []string{"Inbox", "Sent", "Trash"}); got != c.want {
			t.Errorf("%s: settingsJoinAnd = %q, want %q", c.locale, got, c.want)
		}
	}
	zh := i18n.WithLocale(context.Background(), "zh-cn")
	if got := settingsJoinAnd(zh, []string{"a", "b"}); got != "a 和 b" {
		t.Errorf("two names = %q", got)
	}
	if got := mailToAccountSources(zh, []string{"a", "b", "c", "d"}); got != "a、b、c 和 d" {
		t.Errorf("mailToAccountSources = %q", got)
	}
}

func TestJapaneseTimeAndListLabels(t *testing.T) {
	ctx := i18n.WithLocale(context.Background(), "ja")
	if got := settingsJoinAnd(ctx, []string{"a", "b"}); got != "a、b" {
		t.Errorf("two-item list = %q, want a、b", got)
	}
	if got := mailToAccountSources(ctx, []string{"a", "b", "c"}); got != "a、b、c" {
		t.Errorf("mail source list = %q, want a、b、c", got)
	}
	for _, c := range []struct {
		minutes int
		want    string
	}{
		{5, "5分ごと"}, {60, "1時間ごと"}, {360, "6時間ごと"}, {1440, "1日1回"},
	} {
		if got := calendarSubscriptionRefreshLabel(ctx, c.minutes); got != c.want {
			t.Errorf("subscription interval %d = %q, want %q", c.minutes, got, c.want)
		}
	}
	for _, c := range []struct {
		minutes int
		want    string
	}{
		{5, "5分"}, {60, "1時間"}, {1440, "1日"},
	} {
		if got := CalendarReminderSpan(ctx, c.minutes); got != c.want {
			t.Errorf("reminder span %d = %q, want %q", c.minutes, got, c.want)
		}
	}
	if got := CalendarReminderLabel(ctx, 5); got != "5分前" {
		t.Errorf("reminder label = %q, want 5分前", got)
	}
	if got := i18n.T(ctx, "push.reminder.in", "span", CalendarReminderSpan(ctx, 5)); got != "5分後" {
		t.Errorf("push reminder = %q, want 5分後", got)
	}
	if got := i18n.T(ctx, "js.settings.sync.polling_title", "minutes", 5); got != "定期確認（5分ごと）" {
		t.Errorf("polling title = %q", got)
	}
	if got := i18n.T(ctx, "security.totp.parameters", "algorithm", "SHA1", "digits", 6, "period", 30); got != "SHA1、6桁、30秒ごと" {
		t.Errorf("TOTP parameters = %q", got)
	}
}
