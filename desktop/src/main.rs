#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tao::{
    dpi::LogicalSize,
    event::{Event, StartCause, WindowEvent},
    event_loop::{ControlFlow, EventLoopBuilder},
    window::WindowBuilder,
};
use wry::WebViewBuilder;

#[derive(Debug)]
enum UserEvent {
    Minimize,
    ToggleMaximize,
    Close,
    DragWindow,
}

const APP_HTML: &str = include_str!("../../gravity_pocket_music.html");

fn main() -> wry::Result<()> {
    let event_loop = EventLoopBuilder::<UserEvent>::with_user_event().build();
    let proxy = event_loop.create_proxy();

    let window = WindowBuilder::new()
        .with_title("Gravity Pocket")
        .with_inner_size(LogicalSize::new(1320.0, 820.0))
        .with_min_inner_size(LogicalSize::new(900.0, 580.0))
        .with_decorations(false)
        .with_transparent(false)
        .with_visible(true)
        .build(&event_loop)
        .expect("Failed to create Gravity Pocket window");

    let _webview = WebViewBuilder::new()
        .with_html(APP_HTML)
        .with_transparent(false)
        .with_ipc_handler(move |req| {
            let msg = req.body();
            let _ = match msg.as_str() {
                "win:minimize" => proxy.send_event(UserEvent::Minimize),
                "win:maximize" => proxy.send_event(UserEvent::ToggleMaximize),
                "win:close" => proxy.send_event(UserEvent::Close),
                "win:drag" => proxy.send_event(UserEvent::DragWindow),
                _ => Ok(()),
            };
        })
        .build(&window)?;

    event_loop.run(move |event, _, control_flow| {
        *control_flow = ControlFlow::Wait;

        match event {
            Event::NewEvents(StartCause::Init) => {}
            Event::UserEvent(user_event) => match user_event {
                UserEvent::Minimize => window.set_minimized(true),
                UserEvent::ToggleMaximize => window.set_maximized(!window.is_maximized()),
                UserEvent::Close => *control_flow = ControlFlow::Exit,
                UserEvent::DragWindow => {
                    let _ = window.drag_window();
                }
            },
            Event::WindowEvent {
                event: WindowEvent::CloseRequested,
                ..
            } => *control_flow = ControlFlow::Exit,
            _ => (),
        }
    });
}
